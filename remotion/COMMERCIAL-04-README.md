# WAFA Stories — Episode 01: Coffee

This is an original, frame-driven 3D Remotion episode. The café, characters, costumes, and props are newly built and do not reuse the reference video's assets.

The latest Arabic cut with dialogue and embedded captions is `output/video/wafa-commercial-04-coffee-ar-worker-fix.mp4` (53 seconds, 1080×1920, 60 fps, H.264/yuv420p, AAC stereo 48 kHz). It corrects the worker spacing and worker-shot framing; the preceding `output/video/wafa-commercial-04-coffee-ar.mp4` remains preserved. The 11 separate Eleven v4 dialogue clips are in `public/audio/commercial-04/ar/`. The owner rated the latest Arabic full video 10/10. The Turkish version is now in progress from the existing visual animatic and localized script; its dialogue and timing are still pending.

## Compositions

- `WafaStoriesEpisode01Arabic`
- `WafaStoriesEpisode01ArabicClean`
- `WafaStoriesEpisode01Turkish`
- `WafaStoriesEpisode01English`

The three localized scripts and content-width, bottom-only captions are in `src/commercial-04/locales.ts`. Arabic caption intervals are paced to measured dialogue clip durations; this is utterance-level timing, not phoneme-level alignment. The latest owner revisions slow mouth and gesture cycles, keep Abu Ali and his friend visible through product cutaways, place the worker on the left with a clear gap from the seated friend, use the real Arabic coffee-card header in a phone-sized UI, shorten the long post-delivery pauses, and end with the two friends rather than the cat. Reusable stylized 3D characters, the miniature café, coffee props, card scene, camera beats, and Wafa cat usage are in `src/commercial-04/Commercial04.tsx`.

## Verified product details and deliberate limits

- Coffee is a supported stamp icon; the actual shop threshold defaults to five and can be configured from 1 to 10.
- A permanent café join QR and a separate customer personal QR are different product flows. The episode keeps them separate.
- The join QR artwork is a visual demo and must not resolve to a real customer or shop.
- The current Wafa app's reward text is hardcoded to a free haircut. No café-specific reward description is configurable. The episode therefore says “Reward ready” and does not claim that Wafa currently supports a free-coffee reward rule.
- The app can provide customer cards without a native app. Wallet issuance is not featured as a universal claim.
- The official cat asset is reused unchanged. New dialogue characters are original designs.

## Voice workflow

The four user-provided Arabic role voice IDs are in `src/commercial-04/voice-config.json`; that approval applies to Arabic only. Turkish voices need their own auditions and owner selection. The voice-generation script uses the official `@elevenlabs/elevenlabs-js` SDK and reads `ELEVENLABS_API_KEY` from the ignored `remotion/.env` on the server side, with macOS Keychain as a fallback. Run Arabic auditions with `npm run voices:commercial-04 -- audition`; generate an approved locale with `npm run voices:commercial-04 -- full ar-IQ` or `-- full tr-TR`. Each locale requires its own role voices and approval file, so Arabic voices cannot be applied accidentally to Turkish. Earlier Arabic audio was generated through the ElevenLabs flow [WAFA Stories Arabic dialogue](https://elevenlabs.io/app/flows/zEOmApb4aeANlb6T8NCq). Confirm commercial-use eligibility against the account plan before publishing.

## Current preview

The visual-only animatics remain under `output/previews/commercial-04/`. The Arabic final MP4 includes the dialogue, music, provisional SFX, and embedded captions. Turkish and English captions remain provisional until their localized voices are generated.

Provisional SRTs are generated from the same locale captions with:

```sh
node --experimental-strip-types scripts/export-commercial-04-subtitles.mjs
```

The Arabic SRT is saved as `output/subtitles/commercial-04/wafa-stories-episode01-ar.srt`; it follows the dialogue-paced caption intervals. Turkish and English SRT files remain marked provisional.

## Render

Use the existing Remotion project from `remotion/`. Include the public asset flags when rendering so the QR textures resolve. Keep previously approved exports intact. For the worker-spacing revision, render to a new intermediate filename, then stream-copy the AAC track from the preceding approved cut into the new picture so dialogue, music, effects, and caption timing stay unchanged:

```sh
npx remotion render src/index.ts WafaStoriesEpisode01Arabic output/video/wafa-commercial-04-coffee-ar-worker-fix-render.mp4 --public-dir=public --public-path=/ --codec=h264 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --crf=18
ffmpeg -v error -i output/video/wafa-commercial-04-coffee-ar-worker-fix-render.mp4 -i output/video/wafa-commercial-04-coffee-ar.mp4 -map 0:v:0 -map 1:a:0 -c copy -shortest -movflags +faststart output/video/wafa-commercial-04-coffee-ar-worker-fix.mp4
```

The current Arabic MP4 has dialogue and embedded captions. Recheck timing if the voice clips or script change; the Turkish and English exports still need their own dialogue tracks before they are final.
