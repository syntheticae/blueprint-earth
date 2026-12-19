"""Install MIT Remocn components and their transitive helpers cleanly into src/components/remocn/."""
from __future__ import annotations

import json
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = ROOT / "src" / "components" / "remocn"
BASE.mkdir(parents=True, exist_ok=True)
SEEN: set[str] = set()


def fetch_json(slug: str) -> dict:
    clean = slug.replace("@remocn/", "").strip()
    url = f"https://remocn.dev/r/{clean}.json"
    req = urllib.request.Request(url, headers={"User-Agent": "blueprint-earth-setup"})
    return json.loads(urllib.request.urlopen(req, timeout=20).read().decode("utf-8"))


def rewrite_imports(content: str, target: pathlib.Path) -> str:
    rel_parts = target.relative_to(BASE).parts
    depth = len(rel_parts) - 1
    prefix = "../" * depth if depth > 0 else "./"
    patterns = [
        r'from\s+["\']@/components/remocn/([^"\']+)["\']',
        r'from\s+["\']@/lib/remocn/([^"\']+)["\']',
        r'from\s+["\']@/lib/([^"\']+)["\']',
        r'from\s+["\']\.\./\.\./lib/([^"\']+)["\']',
    ]
    for pat in patterns:
        content = re.sub(pat, lambda m: f'from "{prefix}{m.group(1)}"', content)
    return content


def install(slug: str) -> None:
    clean = slug.replace("@remocn/", "").strip()
    if clean in SEEN:
        return
    SEEN.add(clean)
    data = fetch_json(clean)
    for dep in data.get("registryDependencies", []):
        install(dep)
    for entry in data.get("files", []):
        raw_path = entry["path"]
        rel = re.sub(r"^registry/remocn/", "", raw_path)
        rel = re.sub(r"^registry/lib/", "", rel)
        target = BASE / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        content = rewrite_imports(entry["content"], target)
        target.write_text(content, encoding="utf-8")
        print(f"Installed: {target.relative_to(ROOT).as_posix()}")


if __name__ == "__main__":
    names = sys.argv[1:] or [
        "whip-pan",
        "zoom-blur",
        "push-through",
        "impact-shake",
        "scribble-circle",
        "ink-arrow",
    ]
    for name in names:
        install(name)
    print("Total Remocn modules installed:", sorted(SEEN))
