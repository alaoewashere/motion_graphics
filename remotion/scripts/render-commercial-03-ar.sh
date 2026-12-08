#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p ../output/video ../output/subtitles ../output/previews/commercial-03-ar
npx remotion render src/index.ts WafaCommercial03Arabic ../output/video/wafa-commercial-03-ar.mp4 --codec=h264 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --crf=18 --overwrite
npx remotion render src/index.ts WafaCommercial03ArabicClean ../output/video/wafa-commercial-03-ar-clean.mp4 --codec=h264 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --crf=18 --overwrite
node scripts/generate-commercial-03-ar-srt.mjs
