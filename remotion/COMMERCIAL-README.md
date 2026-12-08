# Wafa commercial

This Remotion project contains vertical Wafa barber-shop commercials in Iraqi Arabic, Turkish, and English. Arabic and English are 55 seconds; Turkish follows the supplied narration and is 67.5 seconds. All versions are 1080 × 1920 at 60 fps, with a captioned export and a clean export without burned-in captions. MP4 exports are in `../output/video/`; external SRT files are in `../output/subtitles/`.

## Render

From this directory, render one version with:

```sh
./scripts/render-commercial.sh ar
./scripts/render-commercial.sh tr
./scripts/render-commercial.sh en
```

These commands create `../output/video/wafa-commercial-{ar,tr,en}.mp4`. Add `clean` as the second argument for the caption-free version, for example `./scripts/render-commercial.sh ar clean`; it creates `wafa-commercial-ar-clean.mp4` in the same folder.

The Remotion compositions can also be rendered directly:

| Language | Captioned | Clean |
|---|---|---|
| Iraqi Arabic | `WafaCommercialAR` | `WafaCommercialARClean` |
| Turkish | `WafaCommercialTR` | `WafaCommercialTRClean` |
| English | `WafaCommercialEN` | `WafaCommercialENClean` |

## Source and production notes

- `src/commercial/WafaCommercial.tsx` contains the nine animated story scenes and the separate narration, music, effects, and caption tracks.
- `src/commercial/Illustration.tsx` contains reusable vector shop, phone, QR scan-frame, customer, loyalty-card, and icon components.
- `src/config/brand.ts` reads approved palette and typography values from `../brand/design-tokens.json`. The official Wafa logo, font subsets, and approved black cat are loaded from the existing brand assets.
- Localized copy is in `src/locales/{ar-IQ,tr-TR,en-US}.json`; Turkish captions use Remotion `Caption` records in `src/locales/caption-timing-tr.json`.
- Arabic uses 42 short caption beats; Turkish uses 51. Both omit the duplicate narrative headings above the frame and keep only the lower captions.
- Arabic and Turkish use the supplied ElevenLabs recordings. English remains a draft narration generated with macOS `say` voice Daniel. The local voiceover script deliberately leaves the supplied Turkish recording untouched.
- `scripts/generate-sfx.py` creates the original scan, stamp, Wallet-suggestion, transition, and brand-reveal sound cues. The Mixkit instrumental and its usage limits are documented in `AUDIO-CREDITS.md`.
- Frame previews are in `../output/previews/ar/`. They were rendered from the Arabic composition at representative points across the story.

## Product accuracy

The card shown is labeled as an illustrative example. It uses the requested barber program: five stamps, with the sixth haircut free. Wafa supports a configurable stamp threshold, so a real shop's card must use that shop's saved reward setting. The scan illustration is a visual scan-frame motif; it is not a live or customer-specific QR code.

The nearby-screen moment appears only in the Arabic edit. It represents Wafa's optional Apple Wallet pass suggestion: the shop must enable it and configure its location, and iOS decides whether and when to show it. The spot includes that qualification; it is not depicted as an SMS or a guaranteed push notification. Turkish instead shows the customer voluntarily opening the loyalty card, with no location notification.

## Export details

The render script uses H.264, `yuv420p`, AAC at 256 kbps, and CRF 18. It then masters audio to -16 LUFS integrated with a -1.5 dB true-peak ceiling for consistent playback across languages. Music plays under the narration at a low level, with brief lifts in narration gaps; original sound cues mark the scan, stamps, Wallet moment, transitions, and Wafa reveal. The user-provided reference video is not included in the composition or output.
