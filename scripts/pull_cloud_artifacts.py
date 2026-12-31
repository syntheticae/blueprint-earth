"""Fast multi-stream GitHub Actions artifact downloader for Blueprint Earth v7.4.

Supports:
  - Proof-only lightweight Remote Agent audit (`--proof-only --keep-cloud` -> ~4 MB QA sheets + manifests)
  - AES-256-GCM encrypted split v7.4 artifacts (`blueprint-<ep>-final-16x9-<run_id>` + `final-teasers`)
  - Legacy unencrypted v5/v6 artifacts (`blueprint-<ep>-final-*`)
"""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import subprocess
import sys
import time
import urllib.request
import zipfile
from pathlib import Path
from typing import Any

REPO = "syntheticae/blueprint-earth"
ROOT = Path(__file__).resolve().parent.parent


def select_matching_artifacts(artifacts: list[dict[str, Any]], name_or_prefix: str) -> list[dict[str, Any]]:
    """Return exact artifact match if present, otherwise all non-expired artifacts starting with prefix."""
    live = [a for a in artifacts if not a.get("expired")]
    exact = [a for a in live if a.get("name") == name_or_prefix]
    if exact:
        return exact
    return [a for a in live if str(a.get("name", "")).startswith(name_or_prefix)]


_GH_TOKEN_CACHE: str | None = None


def _get_gh_token() -> str:
    global _GH_TOKEN_CACHE
    if not _GH_TOKEN_CACHE:
        _GH_TOKEN_CACHE = subprocess.check_output(["gh", "auth", "token"], text=True).strip()
    return _GH_TOKEN_CACHE


def _list_run_artifacts(run_id: str) -> list[dict[str, Any]]:
    raw = subprocess.check_output(
        ["gh", "api", "--paginate", f"repos/{REPO}/actions/runs/{run_id}/artifacts"], text=True
    ).strip()
    if not raw:
        return []
    decoder = json.JSONDecoder()
    idx = 0
    arts: list[dict[str, Any]] = []
    while idx < len(raw):
        while idx < len(raw) and raw[idx].isspace():
            idx += 1
        if idx >= len(raw):
            break
        obj, end = decoder.raw_decode(raw, idx)
        if isinstance(obj, dict) and isinstance(obj.get("artifacts"), list):
            arts.extend(obj["artifacts"])
        idx = end
    return arts


def get_redirect_url(art_id: int) -> str:
    """Resolve the signed Azure Blob redirect URL via `gh api` without downloading the body."""
    token = _get_gh_token()
    url = f"https://api.github.com/repos/{REPO}/actions/artifacts/{art_id}/zip"

    class _NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            return None

    opener = urllib.request.build_opener(_NoRedirect)
    req = urllib.request.Request(
        url,
        headers={
            "Authorization": f"Bearer {token}",
            "Accept": "application/vnd.github+json",
            "User-Agent": "blueprint-earth-pull",
        },
    )
    try:
        opener.open(req, timeout=30)
    except urllib.error.HTTPError as e:
        if e.code in (301, 302, 303, 307, 308) and e.headers.get("Location"):
            return e.headers["Location"]
        raise
    raise RuntimeError(f"Expected 302 redirect for artifact {art_id}")


def _decrypt_extracted_files(out_dir: Path, keep_encrypted: bool = False) -> None:
    """Decrypt any extracted *.mp4.enc files using artifact-crypto.js and verify SHA-256 against manifest."""
    expected_sha: dict[str, str] = {}
    for mf in sorted(out_dir.glob("manifest_*.json")):
        try:
            data = json.loads(mf.read_text(encoding="utf-8"))
            for item in data.get("files") or []:
                enc_name = item.get("encryptedName")
                sha = item.get("plainSha256")
                if enc_name and sha:
                    expected_sha[enc_name] = sha
        except Exception:
            pass

    crypto_js = ROOT / "scripts" / "artifact-crypto.js"
    for enc_file in sorted(out_dir.glob("*.mp4.enc")):
        plain_out = enc_file.with_name(enc_file.name[:-4])
        cmd = ["node", str(crypto_js), "decrypt", "--in", str(enc_file), "--out", str(plain_out)]
        if enc_file.name in expected_sha:
            cmd.extend(["--expected-sha256", expected_sha[enc_file.name]])
        print(f"[decrypt] {enc_file.name} -> {plain_out.name}...", flush=True)
        subprocess.run(cmd, check=True)
        if not keep_encrypted:
            enc_file.unlink(missing_ok=True)


def _download_single_artifact(art: dict[str, Any], out_dir: Path, streams: int = 12) -> None:
    t0 = time.perf_counter()
    name = str(art["name"])
    out_dir.mkdir(parents=True, exist_ok=True)
    loc = get_redirect_url(int(art["id"]))

    with urllib.request.urlopen(urllib.request.Request(loc, method="HEAD"), timeout=30) as r:
        total = int(r.headers["Content-Length"])

    eff_streams = 1 if total < 2_000_000 else streams
    print(f"[{name}] {total / 1e6:.2f} MB — downloading ({eff_streams} parallel streams)...", flush=True)
    part_dir = out_dir / f"_parts_{art['id']}"
    part_dir.mkdir(exist_ok=True)
    chunk_size = (total + eff_streams - 1) // eff_streams

    def fetch(idx: int) -> Path:
        s = idx * chunk_size
        e = min(total - 1, s + chunk_size - 1)
        pfile = part_dir / f"part_{idx:02d}.bin"
        if s > e:
            pfile.write_bytes(b"")
            return pfile
        for attempt in range(5):
            try:
                req = urllib.request.Request(loc, headers={"Range": f"bytes={s}-{e}"})
                with urllib.request.urlopen(req, timeout=120) as resp, open(pfile, "wb") as fh:
                    while True:
                        buf = resp.read(262144)
                        if not buf:
                            break
                        fh.write(buf)
                return pfile
            except Exception as exc:
                if attempt == 4:
                    raise RuntimeError(f"Part {idx} failed: {exc}") from exc
                time.sleep(2 * (attempt + 1))
        return pfile

    with concurrent.futures.ThreadPoolExecutor(max_workers=eff_streams) as ex:
        part_files = list(ex.map(fetch, range(eff_streams)))

    zip_path = out_dir / f"{name}.zip"
    with open(zip_path, "wb") as out_fh:
        for pf in part_files:
            with open(pf, "rb") as in_fh:
                while True:
                    buf = in_fh.read(1048576)
                    if not buf:
                        break
                    out_fh.write(buf)
            pf.unlink(missing_ok=True)
    part_dir.rmdir()

    with zipfile.ZipFile(zip_path, "r") as zf:
        zf.extractall(out_dir)
    zip_path.unlink(missing_ok=True)

    dt = time.perf_counter() - t0
    files = [(p.name, round(p.stat().st_size / 1e6, 2)) for p in sorted(out_dir.iterdir()) if p.is_file()]
    print(f"[{name}] DONE in {dt:.1f}s ({total / 1e6 / max(dt, 0.1):.2f} MB/s) -> {files}", flush=True)


def download_artifact(
    run_id: str,
    name_or_prefix: str,
    out_dir: Path,
    streams: int = 12,
    decrypt: bool = True,
    delete_cloud: bool = False,
) -> list[dict[str, Any]]:
    arts = _list_run_artifacts(run_id)
    matched = select_matching_artifacts(arts, name_or_prefix)
    if not matched:
        raise RuntimeError(f"No artifacts matching '{name_or_prefix}' in run {run_id}: {[a['name'] for a in arts]}")
    for art in matched:
        _download_single_artifact(art, out_dir, streams=streams)
    if decrypt:
        _decrypt_extracted_files(out_dir)
    if delete_cloud:
        for art in matched:
            subprocess.run(["gh", "api", "-X", "DELETE", f"repos/{REPO}/actions/artifacts/{art['id']}"], check=True)
            print(f"[cloud-cleanup] Deleted artifact {art['name']} ({art['id']})", flush=True)
    return matched


def main() -> None:
    # Preserve backward-compatible 3-positional-arg CLI: pull_cloud_artifacts.py <run_id> <name_or_prefix> <out_dir>
    if len(sys.argv) == 4 and not sys.argv[1].startswith("-"):
        download_artifact(sys.argv[1], sys.argv[2], Path(sys.argv[3]))
        return

    ap = argparse.ArgumentParser(description="Blueprint Earth v7.4 Multi-Stream Artifact Puller")
    ap.add_argument("--run-id", required=True)
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep10")
    ap.add_argument("--out", required=True, type=Path)
    ap.add_argument("--streams", type=int, default=12)
    ap.add_argument("--proof-only", action="store_true", help="Pull ONLY lightweight *_qa_sheet.png + manifest (~4 MB) for Remote QA")
    ap.add_argument("--keep-cloud", action="store_true", default=True, help="Keep GitHub Actions artifacts for VPS Parking Relay (default)")
    ap.add_argument("--delete-cloud", action="store_true", help="Delete downloaded GitHub Actions artifacts after verified local decrypt")
    ap.add_argument("--no-decrypt", action="store_true", help="Skip automatic AES-256-GCM decryption of *.mp4.enc")
    args = ap.parse_args()

    prefix = f"blueprint-{args.episode}-proof-" if args.proof_only else f"blueprint-{args.episode}-final-"
    should_delete = bool(args.delete_cloud and not args.proof_only)
    download_artifact(
        args.run_id,
        prefix,
        args.out,
        streams=args.streams,
        decrypt=not args.no_decrypt and not args.proof_only,
        delete_cloud=should_delete,
    )


if __name__ == "__main__":
    main()
