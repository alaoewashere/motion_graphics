# Continue this project on Windows

The repository contains Wafa source, creative notes, references, generated voice tracks, captions, and rendered videos. macOS `node_modules` and the local `.env` are intentionally excluded: dependencies must be installed for Windows, and `.env` holds an ElevenLabs credential. A blank `remotion/.env.example` is included.

## First setup

Install Git for Windows and Node.js 22.13 or newer (or a supported Node 24 release). In PowerShell:

```powershell
git clone https://github.com/alaoewashere/motion_graphics.git
cd motion_graphics\remotion
npm ci
Copy-Item .env.example .env
notepad .env
npm run dev
```

Add `ELEVENLABS_API_KEY` to the local `.env` only if you need to generate new voice audio. The existing Arabic and Turkish voice files and their alignment data are already in the repository; do not regenerate them just to render the videos.

## Render Commercial #06

Run these from `motion_graphics\remotion`:

```powershell
npx remotion render src/index.ts WafaCommercial06Arabic output/video/wafa-commercial-06-carwash-ar.mp4 --codec=h264 --crf=20 --pixel-format=yuv420p --audio-codec=aac --concurrency=2 --overwrite
npx remotion render src/index.ts WafaCommercial06Turkish output/video/wafa-commercial-06-carwash-tr.mp4 --codec=h264 --crf=20 --pixel-format=yuv420p --audio-codec=aac --concurrency=2 --overwrite
```

The repository `.gitignore` keeps `.env`, dependency folders, local Git metadata, and rebuildable caches out of commits. After a fresh clone, use `npm ci`; never copy the Mac `node_modules` folder to Windows.

## Voice generation

The existing narration is portable and already included. If you intentionally generate new Commercial #06 voice audio, run `node --experimental-strip-types scripts/commercial-06-voiceovers.mjs` from the Remotion folder after setting the key in the local `.env`. This uses the ElevenLabs account and may consume its generation allowance. The shell script that calls Apple's `say` command is Mac-only.
