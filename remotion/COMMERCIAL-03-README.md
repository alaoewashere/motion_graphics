# Wafa Commercial #03 — Arabic and Turkish

**من زبون عابر إلى زبون دائم** follows one customer's disconnected barber visits as they become a red route back to a familiar chair. The visual idea is original to Wafa and uses the reference for its retention message only.

## Project files

- Composition: `src/commercial-03/WafaCommercial03Arabic.tsx`
- Turkish composition: `src/commercial-03/WafaCommercial03Turkish.tsx`
- Timing: `src/commercial-03/timeline.ts`
- Turkish scene timing: `src/commercial-03/timeline-tr.ts`
- Localized scripts: `src/locales/commercial-03-ar.json`, `commercial-03-tr.json`, `commercial-03-en.json`
- Caption timings: `src/locales/caption-timing-03-ar.json`
- Turkish caption timings: `src/locales/caption-timing-03-tr.json`
- Sound design: `src/commercial-03/SOUND-CUES.md`
- SFX catalog: `public/audio/sfx/SFX_CATALOG.md`
- Original supplied voiceover: `public/audio/ar/commercial-03-voiceover.mp3`
- Supplied Turkish voiceover: `public/audio/tr/commercial-03-voiceover.mp3`

## Render

From this directory:

```bash
bash scripts/render-commercial-03-ar.sh
```

This creates:

- `../output/video/wafa-commercial-03-ar.mp4`
- `../output/video/wafa-commercial-03-ar-clean.mp4`
- `../output/subtitles/wafa-commercial-03-ar.srt`

The captioned and clean cuts share the same visuals and audio; the clean cut omits the short lower caption track. The composition is 1080×1920 at 60 fps, with a 64-second timeline. The supplied 63.712625-second narration is not sped up.

The Arabic logo revision moves the official black Wafa wordmark above the shop. Its previous render is preserved under `../output/archive/commercial-03-v4-before-logo/`.

## Turkish render

From this directory, run `bash scripts/render-commercial-03-tr.sh` to create the captioned and clean MP4s and `../output/subtitles/wafa-commercial-03-tr.srt`. The supplied 70.269375-second recording is kept at its original speed. Sixty-one short captions use word-level timing corrected against the prepared Turkish script; scene boundaries and effects follow the Turkish recording's own story beats. The Wafa storefront logo is black and placed above the shop, and the owner setup card fits the phone as its fifth stamp lands on the spoken line.

## Owner-reviewed pacing revision

The owner rated v2 7/10, then praised v3 (“جميل جدا”) without a numeric score. V3 counts the opening calendar from 1 to 14, reveals the three salon choices one by one, and stages the Wafa mirror passage as barber cue → QR → phone → scan. V4 completes the five-stamp sequence through the haircut reward and stages the two-weeks scene one spoken beat at a time. The later v2 scenes are preserved.

Final review assets are in `../output/previews/`. The owner's feedback on the logo revision and Turkish version is pending.

## Product and demo notes

- QR artwork is deliberately synthetic and non-scannable. Sample customers and shops are fictional and labeled as an example.
- The five-stamp haircut example follows the current product configuration shown in the Wafa project; the threshold and icon are configurable.
- The barber scanning the customer's personal QR and awarding a stamp follows the existing workflow. The film does not imply automatic visit logging, a location notification, or guaranteed retention.
- The Turkish edit localizes the wallet, loyalty card, calendar, QR demo label, and closing card.

## Review limits

Turkish word timestamps were generated with speech recognition and corrected against the prepared script; the mix was not perceptually auditioned here. The SFX catalog uses measured technical profiles. Please review the final mix by ear before paid publication.
