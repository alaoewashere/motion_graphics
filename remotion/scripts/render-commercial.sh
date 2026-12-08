#!/bin/sh
set -eu

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
REMOTION_ROOT="$(dirname -- "$SCRIPT_DIR")"
PROJECT_ROOT="$(dirname -- "$REMOTION_ROOT")"
LANGUAGE="${1:-}"
CAPTION_MODE="${2:-captioned}"

case "$LANGUAGE" in
  ar) LOCALE="AR" ;;
  tr) LOCALE="TR" ;;
  en) LOCALE="EN" ;;
  *) printf '%s\n' "Usage: $0 {ar|tr|en} [captioned|clean]" >&2; exit 2 ;;
esac

case "$CAPTION_MODE" in
  captioned)
    COMPOSITION="WafaCommercial${LOCALE}"
    SUFFIX=""
    ;;
  clean)
    COMPOSITION="WafaCommercial${LOCALE}Clean"
    SUFFIX="-clean"
    ;;
  *) printf '%s\n' "Caption mode must be 'captioned' or 'clean'." >&2; exit 2 ;;
esac

OUTPUT="$PROJECT_ROOT/output/video/wafa-commercial-${LANGUAGE}${SUFFIX}.mp4"
mkdir -p "$PROJECT_ROOT/output/video"
cd "$REMOTION_ROOT"
npx remotion render src/index.ts "$COMPOSITION" "$OUTPUT" \
  --codec=h264 \
  --pixel-format=yuv420p \
  --audio-codec=aac \
  --audio-bitrate=256k \
  --crf=18 \
  --overwrite

"$SCRIPT_DIR/master-audio.sh" "$OUTPUT"
