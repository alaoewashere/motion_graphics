#!/bin/sh
set -eu

INPUT="${1:-}"
if [ -z "$INPUT" ] || [ ! -f "$INPUT" ]; then
  printf '%s\n' "Usage: $0 path/to/video.mp4" >&2
  exit 2
fi

OUTPUT="${INPUT%.mp4}.master.mp4"
ffmpeg -y -hide_banner -loglevel error -i "$INPUT" \
  -map 0:v:0 -map 0:a:0 \
  -c:v copy \
  -af "loudnorm=I=-16:TP=-1.5:LRA=11" \
  -c:a aac -b:a 256k -ar 48000 \
  -shortest \
  -movflags +faststart \
  "$OUTPUT"

python3 -c 'import sys; from pathlib import Path; Path(sys.argv[2]).replace(sys.argv[1])' "$INPUT" "$OUTPUT"
