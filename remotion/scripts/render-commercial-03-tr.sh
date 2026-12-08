#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p ../output/video ../output/subtitles
npx remotion render src/index.ts WafaCommercial03Turkish ../output/video/wafa-commercial-03-tr.mp4 --codec=h264 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --crf=18 --overwrite
npx remotion render src/index.ts WafaCommercial03TurkishClean ../output/video/wafa-commercial-03-tr-clean.mp4 --codec=h264 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --crf=18 --overwrite
node scripts/generate-commercial-03-tr-srt.mjs
