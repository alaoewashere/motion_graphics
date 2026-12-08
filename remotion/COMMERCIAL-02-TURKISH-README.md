# Wafa Commercial 02 — Turkish

Turkish localization of Commercial #02, rendered with the supplied native Turkish voiceover. Turkish interface labels and fictional sample customers are localized independently from the Arabic version.

## Render

```sh
cd remotion
bash scripts/render-commercial-02-turkish.sh
```

Outputs:

- `output/video/wafa-commercial-02-tr.mp4` — Turkish captions, whose background fits each caption instead of spanning the frame.
- `output/video/wafa-commercial-02-tr-clean.mp4` — clean version without captions.

Both outputs are 1080 × 1920 at 60 fps, H.264 video and AAC audio. The supplied 61.074-second voiceover plays at its original speed in a 61.5-second composition.

The matching subtitle file is `output/subtitles/wafa-commercial-02-tr.srt`. Its timings are stored in `src/locales/caption-timing-02-tr.json`.

## Accuracy

- Customer names and visit records are fictional examples, labeled as demo data.
- The visit panel says “recorded visit” and does not claim that every chair occupancy is tracked automatically.
- The QR graphic is marked as a non-scannable demo.
- The customer's return is voluntary; no location alert is shown.
- The existing Wafa logo, palette, fonts, mascot, licensed music and sound cues are reused.
