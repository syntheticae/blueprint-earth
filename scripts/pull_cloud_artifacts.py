"""Fast multi-stream GitHub Actions artifact downloader for Blueprint Earth v5."""

from __future__ import annotations

import concurrent.futures
import json
import subprocess
import sys
import time
import urllib.request
import zipfile
from pathlib import Path

REPO = "syntheticae/blueprint-earth"


def get_redirect_url(art_id: int) -> str:
    """Resolve the signed Azure Blob redirect URL via `gh api` without downloading the body."""
    token = subprocess.check_output(["gh", "auth", "token"], text=True).strip()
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


def download_artifact(run_id: str, name: str, out_dir: Path, streams: int = 12) -> None:
    t0 = time.perf_counter()
    out_dir.mkdir(parents=True, exist_ok=True)
    raw = subprocess.check_output(
        ["gh", "api", f"repos/{REPO}/actions/runs/{run_id}/artifacts"], text=True
    )
    arts = json.loads(raw)["artifacts"]
    art = next(a for a in arts if a["name"] == name)
    loc = get_redirect_url(int(art["id"]))

    with urllib.request.urlopen(urllib.request.Request(loc, method="HEAD"), timeout=30) as r:
        total = int(r.headers["Content-Length"])

    print(f"[{name}] {total / 1e6:.2f} MB — downloading ({streams} parallel streams)...", flush=True)
    part_dir = out_dir / "_parts"
    part_dir.mkdir(exist_ok=True)
    chunk_size = (total + streams - 1) // streams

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

    with concurrent.futures.ThreadPoolExecutor(max_workers=streams) as ex:
        part_files = list(ex.map(fetch, range(streams)))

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


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent / "out"
    jobs = [
        ("50449130901", "blueprint-ep02-final-50449130901", root / "cloud_ep02_50449130901"),
        ("50449134159", "blueprint-ep03-final-50449134159", root / "cloud_ep03_50449134159"),
    ]
    if len(sys.argv) == 4:
        jobs = [(sys.argv[1], sys.argv[2], Path(sys.argv[3]))]
    for run_id, name, out_dir in jobs:
        download_artifact(run_id, name, out_dir)
