# Wafa Commercial 02 — اعرف زبونك

Second Wafa campaign, isolated from the production application. This composition uses the supplied Iraqi Arabic voice recording and draws on the structure and pace of the supplied reference. The reference clip and its visual identity are not included in the render.

## Render

```sh
cd remotion
bash scripts/render-commercial-02.sh
```

Outputs: `output/video/wafa-commercial-02-ar.mp4` with short Arabic captions and `output/video/wafa-commercial-02-ar-clean.mp4` without captions. Both are 1080 × 1920, 60 fps, H.264 video and AAC audio. The 49.44-second voiceover is preserved at its original speed in a 50-second composition.

Captions are short Iraqi Arabic beats in `src/locales/caption-timing-02-ar.json`. Generate the matching SRT with:

```sh
cd remotion
node scripts/generate-commercial-02-srt.mjs
```


## Brand and product accuracy

- Colors, logos, fonts and mascot come from the approved Wafa project assets.
- The barber scenario, 200 customers and 10 known people are illustrative story figures, not Wafa analytics.
- The decorative QR in the scene is explicitly a non-scannable demo.
- The sample customer names and dashboard values are synthetic. Visits are described as recorded; a card view or join is not presented as a physical visit.
- The return scene shows the customer opening the card voluntarily. It does not simulate unverified location notifications.
- The loyalty pass is marked as an example and uses the project's existing five-stamp / sixth-visit demo.
- The supplied voiceover is paired with the existing licensed Mixkit music and original Wafa Reel Kit sound cues.

The original Commercial 01 compositions and outputs remain separate and unchanged by this composition.

Turkish localization: see [COMMERCIAL-02-TURKISH-README.md](./COMMERCIAL-02-TURKISH-README.md).
