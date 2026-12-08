# Wafa Reel Kit

A self-contained Wafa brand and content kit for Iraq, Türkiye and future localized markets. It now includes a finished, animated, multilingual barber-retention commercial alongside the original editable Remotion Reel starter and social layout backgrounds for Canva.

## Contents

- `brand/` — original Wafa SVG wordmarks, icon, mascot, app icons, Wallet issuer logo and the licensed Noto Sans Arabic Variable font subsets. See [brand/BRAND.md](brand/BRAND.md) for source assets and [brand/BRAND-SYSTEM.md](brand/BRAND-SYSTEM.md) for the editor-ready content system.
- `brand/design-tokens.json` — shared Wafa color, typography, layout and motion tokens for Canva and Remotion workflows.
- `brand/canva/` — three Canva-importable social layout backgrounds and instructions for building editable Arabic/Turkish posts on top.
- `remotion/` — the original editable 15-second Reel starter, eight visual brand-book pages, and the multilingual commercial source. Arabic and English versions are 55 seconds; the Turkish cut follows its supplied narration at 67.5 seconds. See [remotion/COMMERCIAL-README.md](remotion/COMMERCIAL-README.md) for rendering, audio, product-accuracy, and caption-free export notes.
- `output/` — rendered commercial exports, localized SRT captions, and Arabic frame previews.
- `reference/design-system-reference/` — user-supplied examples for guide structure only; not Wafa palette or brand assets.
- `product/card-before-3-stamps.png` — mobile app view of the synthetic card at 3/5.
- `product/card-after-4-stamps.png` — matching view at 4/5.
- `product/card-front-3-stamps.png` and `product/card-front-4-stamps.png` — card-face crops for composing scenes.
- `product/barber-stamp-screen-preview.png` — current app’s merchant-side progress and stamp controls in a local synthetic preview. It is not a camera scan screen or a photo of a real business.
- `reference/storyboard-proposed.png` — original three-frame storyboard built from the current app screenshots. It is a proposed direction, not approved footage or an existing motion reference.
- `reference/storyboard-copy.md` — exact copy, timing and scene notes.
- `reference/motion-reference.md` — status and prior direction for the referenced card-turn GIF, which was not available to inspect or include.
- `SHOT-LIST.md` — footage that still needs to be filmed and how to capture it safely.

## Capture notes and limitations

The mobile captures use a 390 × 844 CSS-pixel viewport at 2× output scale; the full-page card PNGs are 780 × 1688 px. The card-face crops and merchant panel are element crops at the same viewport and 2× scale. They use the app’s development-only `/visual-check` route and synthetic fixtures. For the customer screenshots, only the visible browser display was set to 3/5 or 4/5 for the matching static images; no stamp, review, redemption, Wallet, or database action was submitted. The progress wording matches the current app copy. The merchant screenshot shows local customer detail/stamp controls with a generic demo customer; it does not claim a physical QR scan occurred.

Every QR-looking pattern in the exported PNGs is newly generated decorative noise with a prominent DEMO overlay and “not scannable” text. It contains no customer token, URL or encoded payload. These PNGs are for visual planning and should not be used as live passes.

No real demo-flow clips or physical-device scan footage were captured. The exact missing shots and a filming checklist are in [SHOT-LIST.md](SHOT-LIST.md). The reel should use captions/text so the story works with sound off; no face or voiceover is needed.

The earlier Wafa card work referenced `Wafa-Turn-Me-Quarter-Flip.gif`, but the actual file was not present in the repository or local folders searched; no external link was supplied. The storyboard uses actual current app captures and the supplied copy, with calm cuts and a clear 3-to-4 moment. See `reference/motion-reference.md`; no video was copied.

## Continue on Windows

Clone this repository and follow [WINDOWS-SETUP.md](WINDOWS-SETUP.md) to install the project on Windows, restore dependencies, configure a local ElevenLabs key if needed, and render Commercial #06.

## Initial example sectors

The first content examples are a **café** and a **flower shop**. The brand colors, logo and typography stay the same; change only the venue photography, industry label and example benefit. The existing barber UI capture remains a clearly synthetic product fixture and is not the lead sector example.

## Suggested next step for Remotion

Open `remotion/` with `npm run dev` and select `WafaReelStarter` or `WafaReelStarterTR`. Each Reel template is 1080 × 1920, 30 fps and 15 seconds, with editable copy and category props. Replace synthetic product imagery with approved app captures or real isolated footage before presenting a scan as filmed. Preserve the DEMO overlay and never use a live customer QR in marketing.
