# Animation Library

Reusable approved source components live under `remotion/src/`.

## Existing foundations

- Shared palette and media paths: `src/config/brand.ts`.
- Arabic/Turkish caption capsules: `src/commercial-02/WafaCommercial02.tsx`.
- Wafa pass, phone, barber, and store illustrations: `src/commercial/Illustration.tsx`.
- Branded cat/wordmark and Noto Sans Arabic assets: `public/brand/`.

## Commercial #03 additions

- `src/commercial-03/WafaCommercial03Arabic.tsx`: abstract route, storefront tiles, customer avatar, mirror/QR, journey card, configurable loyalty UI, scan/stamp and light brand ending.
- `src/commercial-03/timeline.ts`: scene durations aligned to the supplied voiceover pauses.
- Motion language: routes draw with frame-driven SVG dash offsets; locations, cards, stamps, and camera framing move with deterministic Remotion interpolations.
- `src/commercial-03/SOUND-CUES.md`: editable second-based cue sheet for the scan, stamp, route, and Wafa reveal moments.
- Caption treatment: short RTL capsule at the bottom, content-width with a safe maximum; isolate Latin/numeric progress in LTR spans inside RTL card layouts.
- **Progressive voice-led reveals (Commercial #03 v3):** introduce one visual beat per spoken idea rather than placing the whole scene at its first frame. The reusable pattern counts a visual number in time, reveals choices in order, and stages a QR action as gesture → code → phone → scan. Keep a subtle camera or route movement between beats so the frame does not feel held. Apply this pacing to future reels while changing the metaphor and protagonist per campaign.
- **Reward payoff and uncluttered scene staging (Commercial #03 v4):** land stamps one at a time, then reveal the configured reward exactly on its spoken payoff. For longer narration, stage one focal element per phrase, fade the previous beat when it has served its purpose, and reserve the complete product screen for the line that names it. Avoid holding a fully populated scene under several captions.
- **Localized voice-led timing (Commercial #03 Turkish):** keep a separate scene timeline per language when the supplied narration differs in duration or pacing. Localize card, wallet, QR-demo and end-card copy; attach each progress mark and sound to the spoken action. Keep the full loyalty card inside the phone bounds.

## WAFA Stories — Episode 01 additions (experimental)

- `src/commercial-04/Commercial04.tsx`: reusable toy-like dialogue characters, café environment, coffee props, public-join QR, customer QR, loyalty card, and official cat placement.
- `lookCamera()` plus `CameraDirector`: frame-driven, eased camera moves between wide, speaker close-up, reaction close-up, QR, phone, and end shots. The camera is set from the Remotion frame through a layout effect; avoid `useFrame()` so output stays deterministic.
- `PhoneFrame`, `JoinFormOverlay`, and `CardOverlay`: one consistent phone shell presents the public join QR, name/optional-phone form, loyalty card, and personal stamp QR as screen states. The five-position demo card fills its fifth stamp and reveals generic reward-ready copy because café reward wording is not configurable in Wafa yet.
- `CafeChair` and the customer leg pose: place both café guests on matching chairs, with knees forward and feet below the seats. Keep seats visible in wide shots while leaving the center phone screen clear of faces.
- This is a prototype library. Characters use custom procedural geometry, not production skeletal rigs or phoneme-based lip sync. Commercial #04's Arabic cut has eleven separate voice clips and utterance-level start/duration timing in `voiceovers/commercial-04/ar-IQ/dialogue-manifest.json`; captions are paced to clip durations, not word alignment. Use word-level alignment before claiming precise mouth sync or reusing these pieces as finished lip-synced assets.
- **Worker entrance clearance (Commercial #04 follow-up):** Give an entering character a distinct screen-space mark from the seated guest, then frame the worker shot wide enough to keep both full silhouettes visible with a visible gap. Check the entrance, speaking hold, and pullback; a collision-free world position can still look like an overlap when the camera crops the entering character.
- **Turkish phone-stage spacing (Commercial #04):** For a centered vertical phone, ease the seated friend sideways during the phone/card/QR windows and use a wider phone camera mark. Keep the full face margins visible at the card, public join QR, form, and personal QR beats; restore the original mark between demonstrations. Give the waiter its own wide camera and left-side stage position so the scene reads as an entrance without silhouette overlap.
- **Localized hook and timing:** Keep a separate timeline for each language and stage the first question from frame zero. Use the generated Turkish clip durations and word alignment data for scene and caption timing instead of translating the Arabic timestamps. Preserve the same story beats while letting the Turkish pauses determine their boundaries.

Future scenes should import and adapt these pieces where useful, without duplicating entire commercials.

## Commercial #05 — Storefront and travel revision

- **Mounted localized storefront labels:** `StoreSign` draws the shop name to a `CanvasTexture` and places the plane directly over the 3D fascia. Use the correct text direction per script (RTL Arabic, LTR Turkish), keep a contrasting sign face and trim, and treat the text as a persistent environmental object rather than a caption overlay.
- **Travel-facing character:** The customer starts with a +Z-facing model. For travel along the X axis, use positive Y yaw for rightward travel and negative Y yaw for leftward travel; keep seated and product-demo poses facing camera. Recheck both travel directions in rendered frames because the sign and camera moves can make a correct world-space rotation appear reversed.
- **Exclusive scene occupancy:** Render only the street/customer group or the home/seated group at a time. Cover hard environment switches with a short matching transition mask. This prevents two character instances from briefly occupying the same screen position and appearing as a doubled face.
- **Character clarity:** Remove silhouette-crossing props (the strap and square bag in this revision), then tune head-to-body proportions and add simple ear/brow landmarks. This improves readability while retaining the deliberately stylized procedural model; it is not a photorealism technique.
- **Opening sign reveal:** Start wider long enough to establish both businesses, then ease the camera closer during the first 2.6 seconds. Keep the hook caption below the storefronts so it does not compete with physical shop names.
- **Reversible pavement route (route edition):** `RouteTrace` uses a frame-driven spline with red/cream pavement markers. Let it pass the Wafa storefront on the customer's first path, then reverse it toward Wafa on the decision beat. Keep the physical storefront sign in the establishing shot; do not turn the route into a fake location alert or proximity notification.
- **Return phone placement:** For a late callback phone overlay, keep the phone in screen space beside the customer and verify the head/face margins in the rendered frame. The route edition places it to the right during the 33.25–36.0-second return beat; check both localized renders because the camera and captions can change perceived clearance.

## Commercial #06 — overhead city and wash journey

- `remotion/src/commercial-06/Commercial06.tsx` builds a deterministic miniature city with a top-down camera, a Catmull–Rom road spline, a returning route, physical map labels, home/work/wash landmarks, and a path-following vehicle whose yaw follows the route tangent.
- Use the overhead map to establish geography and repeated passes. Ease toward an overhead wash-bay crop for the first visit; an open-frame canopy keeps the car visible. A solid roof or floor plate can hide the action the closer shot is meant to explain.
- Treat the monthly pass counter as an explicitly illustrative scenario. Make the join QR and loyalty card appear on their spoken cues, and reserve the later phone/card display for the return-choice beat. Use the voluntary card-open story when Wallet location relevance is unverified.
- Per-locale scene markers and voice-aligned caption cues live in `beats-ar.json`, `beats-tr.json`, `captions-ar.json`, and `captions-tr.json`. Effects use each locale's own cue time instead of sharing one narration timeline.
- **Limit:** The environment is procedural and stylized; an overhead camera improves route comprehension but does not create photoreal city detail. Inspect the full-resolution car-wash frame and transition into phone UI, not only the wide map.
