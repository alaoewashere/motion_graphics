#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"
mkdir -p ../output/video ../output/subtitles

npx remotion render WafaCommercial02Turkish ../output/video/wafa-commercial-02-tr.mp4 \
  --codec=h264 \
  --audio-codec=aac \
  --pixel-format=yuv420p \
  --crf=16 \
  --preset=slow

npx remotion render WafaCommercial02TurkishClean ../output/video/wafa-commercial-02-tr-clean.mp4 \
  --codec=h264 \
  --audio-codec=aac \
  --pixel-format=yuv420p \
  --crf=16 \
  --preset=slow

node scripts/generate-commercial-02-turkish-srt.mjs
