#!/usr/bin/env bash
# Blueprint Earth v12.4 — Idempotent 1-Command Remote Container Environment Bootstrap.
# Checks and installs ONLY missing OS/Python/Node dependencies non-interactively,
# links sibling blueprint-earth-brain to studio-brain when mounted, ensures out/ exists,
# and verifies the committed v12 3-track CC0 music bank (`public/audio/bpe_workshop/`).
set -euo pipefail

export DEBIAN_FRONTEND=noninteractive

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "[bootstrap] Checking Blueprint Earth Remote environment in $ROOT_DIR..."

# 0. Auto-link sibling mounted private brain repo (`../blueprint-earth-brain` -> `studio-brain`)
SIBLING_BRAIN="$(cd "$ROOT_DIR/.." && pwd)/blueprint-earth-brain"
if [ -d "$SIBLING_BRAIN/.git" ]; then
  if [ -d "$ROOT_DIR/studio-brain" ] && [ ! -L "$ROOT_DIR/studio-brain" ]; then
    echo "[bootstrap] studio-brain directory already present."
  else
    ln -sfn "$SIBLING_BRAIN" "$ROOT_DIR/studio-brain"
    echo "[bootstrap] Linked studio-brain -> $SIBLING_BRAIN"
  fi
fi

# Ensure scratch output dir exists before Wave 0 tools run
mkdir -p "$ROOT_DIR/out"

# 1. OS packages (ffmpeg + Chromium headless shared libraries) — install only if missing
NEED_APT=()
command -v ffmpeg >/dev/null 2>&1 || NEED_APT+=(ffmpeg)
for pkg in libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libpango-1.0-0 libcairo2; do
  if ! dpkg -s "$pkg" >/dev/null 2>&1 && ! dpkg -s "${pkg}t64" >/dev/null 2>&1; then
    NEED_APT+=("$pkg")
  fi
done

if [ "${#NEED_APT[@]}" -gt 0 ]; then
  echo "[bootstrap] Installing ${#NEED_APT[@]} missing apt packages: ${NEED_APT[*]}"
  sudo -E apt-get update -qq
  sudo -E apt-get install -y -qq "${NEED_APT[@]}"
  sudo -E apt-get install -y -qq libasound2t64 2>/dev/null || sudo -E apt-get install -y -qq libasound2 || true
else
  echo "[bootstrap] OS tools (ffmpeg + Chromium libs) already installed — skipping apt."
fi

# 2. Python packages (`numpy`, `pillow`, `faster-whisper`, `python-dotenv`) — install only if missing
python3 - <<'PY' || pip install --quiet --no-input --break-system-packages numpy pillow faster-whisper python-dotenv
import importlib
for mod in ("numpy", "PIL", "faster_whisper", "dotenv"):
    importlib.import_module(mod)
print("[bootstrap] Python deps (numpy, pillow, faster_whisper, dotenv) already installed — skipping pip.")
PY

# 3. Node dependencies (`node_modules` matching `package-lock.json`)
if [ ! -d "$ROOT_DIR/node_modules" ] || [ ! -x "$ROOT_DIR/node_modules/.bin/remotion" ]; then
  echo "[bootstrap] Running npm ci..."
  npm ci --no-audit --no-fund --prefer-offline
else
  echo "[bootstrap] node_modules + remotion CLI already present — skipping npm ci."
fi

# 4. Verify curated v12 3-track CC0 music bank (`public/audio/bpe_workshop/`) & SFX bank
BGM_COUNT="$(find "$ROOT_DIR/public/audio/bpe_workshop" -maxdepth 1 -type f -name 'bgm_bpe_*.mp3' 2>/dev/null | wc -l | tr -d ' ')"
SFX_COUNT="$(find "$ROOT_DIR/public/audio/sfx" -maxdepth 1 -type f \( -name '*.mp3' -o -name '*.wav' \) 2>/dev/null | wc -l | tr -d ' ')"
echo "[bootstrap] Ready! Curated v12 BGM tracks (bpe_workshop): ${BGM_COUNT}/3 | SFX files: ${SFX_COUNT}"
if [ "${BGM_COUNT}" -lt 3 ]; then
  echo "[bootstrap] WARNING: Expected 3 curated CC0 tracks in public/audio/bpe_workshop/ (found ${BGM_COUNT})." >&2
fi
