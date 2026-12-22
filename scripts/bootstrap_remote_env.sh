#!/usr/bin/env bash
# Blueprint Earth v9.2 — Idempotent 1-Command Remote Container Environment Bootstrap.
# Checks and installs ONLY missing OS/Python/Node dependencies in parallel-friendly order
# and verifies the committed CC0 ambience bank (`public/audio/cc0_bank/`) is ready for reuse.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "[bootstrap] Checking Blueprint Earth Remote environment in $ROOT_DIR..."

# 1. OS packages (ffmpeg + Chromium headless shared libraries) — install only if missing
NEED_APT=()
command -v ffmpeg >/dev/null 2>&1 || NEED_APT+=(ffmpeg)
for pkg in libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libpango-1.0-0 libcairo2; do
  dpkg -s "$pkg" >/dev/null 2>&1 || NEED_APT+=("$pkg")
done

if [ "${#NEED_APT[@]}" -gt 0 ]; then
  echo "[bootstrap] Installing ${#NEED_APT[@]} missing apt packages: ${NEED_APT[*]}"
  sudo apt-get update -qq
  sudo apt-get install -y -qq "${NEED_APT[@]}"
  sudo apt-get install -y -qq libasound2t64 2>/dev/null || sudo apt-get install -y -qq libasound2 || true
else
  echo "[bootstrap] OS tools (ffmpeg + Chromium libs) already installed — skipping apt."
fi

# 2. Python packages (`numpy`, `pillow`, `faster-whisper`) — install only if missing
python3 - <<'PY' || pip install --quiet --break-system-packages numpy pillow faster-whisper
import importlib
for mod in ("numpy", "PIL", "faster_whisper"):
    importlib.import_module(mod)
print("[bootstrap] Python deps (numpy, pillow, faster_whisper) already installed — skipping pip.")
PY

# 3. Node dependencies (`node_modules` matching `package-lock.json`)
if [ ! -d "$ROOT_DIR/node_modules" ] || [ ! -x "$ROOT_DIR/node_modules/.bin/remotion" ]; then
  echo "[bootstrap] Running npm ci..."
  npm ci --no-audit --no-fund
else
  echo "[bootstrap] node_modules + remotion CLI already present — skipping npm ci."
fi

# 4. Verify reusable CC0 ambience bank (`public/audio/cc0_bank/`)
CC0_COUNT="$(find "$ROOT_DIR/public/audio/cc0_bank" -maxdepth 1 -type f \( -name '*.mp3' -o -name '*.wav' \) 2>/dev/null | wc -l | tr -d ' ')"
echo "[bootstrap] Ready! CC0 ambience bank files available for reuse: ${CC0_COUNT}"
