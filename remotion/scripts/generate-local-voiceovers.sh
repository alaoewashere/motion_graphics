#!/bin/sh
set -eu

ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"

# The Turkish track is the ElevenLabs recording supplied by the user; leave it untouched.
say -v Daniel -r 165 -f "$ROOT/voiceovers/en-US.txt" -o /tmp/wafa-voice-en.aiff
ffmpeg -y -hide_banner -loglevel error -i /tmp/wafa-voice-en.aiff -c:a libmp3lame -b:a 192k "$ROOT/public/audio/en/voiceover.mp3"
