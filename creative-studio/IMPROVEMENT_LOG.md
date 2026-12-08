# Improvement Log

## Commercial #03

- **Introduced:** One route metaphor that evolves from disconnected choices to a stable return path; a fresh optical/overhead geography rather than the competitor's horizontal scene layout.
- **Improved:** Scene cuts and captions follow detected pauses in the supplied 63.7-second voiceover; audio is not sped up. The caption background stays fitted to each short bottom caption.
- **Avoided:** Reusing the earlier side-by-side barber comparison, the 200/10 customer grid, duplicate narration text, unverified location notifications, and the one CC0 effect flagged at full-scale peaks.
- **Export review:** Both Arabic MP4s rendered at 1080×1920, 60 fps, 64 s; the captioned AAC mix peaks at -1.2 dBFS. A 16-frame contact sheet and the 1/5 card state were inspected. All 51 caption cues are valid and non-overlapping.
- **Still to review:** Perceptual audition of the 68 SFX and finished mix was not available here; the owner can flag any caption timing or sound that feels early, late, or too quiet. Turkish and English Commercial #03 voice tracks are pending.
- **Next test:** Ask whether the path transformation and the contrast between a shop's configuration and the customer's scan feel clear and memorable.

## Commercial #03 — Remake v2

- Rebuilt the 5/10 version around a new curly-haired, bearded customer and distinct barber/owner characters.
- Matched scene actions to the narration: shop choice, mirror QR scan, wallet card, first stamp, two-week return decision, owner configuration, and the Wafa close.
- Replaced late or generic cues with the QR sweep, stamp confirmation, transition, and reveal sounds at their matching actions.
- Added 47 short bottom-only captions tied to the supplied audio and kept each backing capsule close to its text width.
- Rendered captioned and clean 64-second MP4s. Lint passed; FFprobe verified 1080×1920, 60 fps, H.264/yuv420p, stereo AAC. The clean and captioned audio streams decode identically.
- Visual review used the final-render contact sheet and targeted frames. The mix measures -20.8 dB mean and -0.6 dB peak; perceptual listening was not performed. The owner later rated v2 7/10.

## Commercial #03 — Revision v3

- Applied the owner's 7/10 review: the calendar now counts 1–14; each of the three salon choices is revealed with its spoken line; and the Wafa mirror passage changes through the barber's gesture, QR reveal, phone entry, and scan.
- Preserved the later v2 scenes and added a quiet 14.02-second transition when the story moves inside the salon.
- Rendered captioned and clean 64-second MP4s. The 47 short bottom captions remain synchronized to the supplied voiceover; both exports are 1080×1920, 60 fps, H.264/yuv420p, stereo AAC at 48 kHz.
- `npm run lint` passed. FFprobe metadata matched the requested format, and decoded audio hashes match between captioned and clean exports.
- Reviewed targeted frames around the calendar, three shop reveals, barber cue, QR and scan, plus a 16-frame contact sheet from the final MP4. The owner later praised v3 qualitatively (“جميل جدا”) without giving a numeric score.

## Commercial #03 — Revision v4

- Applied the owner's latest notes: animated all five stamp marks through to the free-haircut reward; simplified the two-weeks passage and revealed its calendar, customer, shop/route, and wallet card as the spoken beats arrive.
- Removed the early prop pile and added stamp-confirmation sounds for the five marks plus a quiet reward cue.
- Rendered captioned and clean MP4s and regenerated the 47-caption SRT. Both files are 64 seconds, 1080×1920, 60 fps, H.264/yuv420p, stereo AAC at 48 kHz; their decoded audio hashes match.
- ESLint/TypeScript passed. Captions are valid and non-overlapping. Reviewed a full contact sheet, a focused 22–36 second sheet, and targeted frames from the final MP4. V4 rating is pending.

## Commercial #03 — Arabic logo and Turkish release

- Moved the official black Wafa cat-and-wordmark above the Wafa shopfront so it reads clearly against the light wall; the earlier Arabic exports and source are archived.
- Created the Turkish cut with the supplied voice recording at its original speed, Turkish UI text, and 61 short word-timed captions.
- Re-timed Turkish scene boundaries and sound cues to its own narration. In the owner-settings beat, the fifth stamp lands as the caption says “bir damga ekliyor,” and the loyalty card fits within the phone.
- Rendered captioned and clean 70.4-second MP4s. ESLint/TypeScript passed; FFprobe confirms 1080×1920, 60 fps, H.264/yuv420p, stereo AAC at 48 kHz. Decoded audio hashes match, and caption timings are valid and non-overlapping.
- Inspected the final contact sheet and the shop logo, owner card, reward, and ending frames. The mix measured -23.3 dB mean and -3.9 dB peak; no perceptual audio audition is claimed. Owner feedback on the Arabic logo revision and Turkish cut is pending.

## Commercial #04 — WAFA Stories Episode 01

- Built an original miniature 3D café scene with three original dialogue characters and the approved Wafa cat. Kept the public join QR separate from the customer QR used to award a stamp.
- Visual review found that camera prop changes were not reaching the Three camera during frame rendering. Added a deterministic frame-driven camera director and smoothed transitions between wide, speaker, reaction, QR, and phone shots. Verified two close-up stills before starting the new full render.
- Applied the product's five-position demonstration card and progressive final-stamp payoff. Used “المكافأة جاهزة” because the current product's reward copy is barber-specific.
- Generated eleven Iraqi Arabic Eleven v4 dialogue clips, one take per utterance, using the owner's delegated voice selection. Added them as separate timed Remotion tracks; two long lines use modest playback-rate adjustments to fit their scene windows.
- Added a localized join-form insert with the product's required name and optional phone, plus separate public and customer QR scenes. Verified the five-position demo card fills from 4/5 to 5/5 before reward-ready copy appears.
- Initial 66.005-second Arabic dialogue cut: rendered at 1080×1920, 60 fps, H.264/yuv420p with AAC stereo at 48 kHz. FFprobe confirmed the output and a contact sheet was inspected. The Arabic SRT follows measured utterance durations; word-level alignment and perceptual audio review are not claimed. Turkish and English remain visual animatics without dialogue. At that point, no owner score had been recorded.

## Commercial #04 — Owner revision

- Owner rated the dialogue **10/10** and requested visual/pacing changes; no score for the full video has been supplied.
- Slowed character motion and made head/body motion stop when the character is silent. Kept both friends visible behind QR/card demonstrations and in the closing composition.
- Reduced the phone UI to a believable phone scale, removed extra stand/prop clutter, used a real Wafa coffee-card screenshot, and adjusted the worker to enter from the side without intersecting Abu Ali.
- Removed the Wafa cat from the final image and shortened the ending so it has no four-second silent tail. Kept music under the remaining dialogue transitions.
- Rendered the revised Arabic cut at 53 seconds, 1080×1920, 60 fps, H.264/yuv420p, AAC stereo 48 kHz. FFmpeg decoded the full file; -55 dB silence detection found no gap longer than 0.5 seconds. Contact sheet and the closing frame were inspected. Perceptual audio audition and phoneme-level lip sync are not claimed.

## Commercial #04 — Phone, QR, and seating revision (2026-12-08)

- Replaced the large 3D phone/card and separate café QR stand with the existing 320×650 phone UI treatment. The loyalty card, public join QR, join form, and personal stamp QR now use the same shell; QR art remains clearly labeled as demo.
- Spaced the guests to either side of the phone and widened the café framing. Changed their legs to a seated pose and added matching chairs. Reviewed nine frames from the full render to check face visibility, QR readability, chair placement, card progress, and the closing scene.
- Rendered the full 53-second Arabic picture and reused the previous AAC stream. FFprobe reports 1080×1920, 60 fps, H.264/yuv420p, AAC stereo at 48 kHz; the file decodes fully and the audio MD5 is unchanged. Previous picture archived. Owner's full-video rating remains pending.

## Commercial #04 — Worker spacing correction (2026-12-08)

- Follow-up review found the entering waiter still crossed the seated friend's silhouette. Moved the worker's mark farther left and widened/reframed only the worker close-up so the waiter stays in frame with a visible gap between both characters.
- Rendered a new 53-second version and reused the preceding AAC stream byte-for-byte. Dialogue, captions, music, effects, and all other scene timing remain as before.
- Reviewed the entrance, worker line, and pullback frames at 34.7, 35.25, 36.1, and 36.5 seconds; the final video decodes fully. The previous approved file remains preserved.

## Commercial #04 — Turkish dialogue cut (2026-12-08)

- Replaced the stale dialogue-free timing with an independent Turkish timeline based on all 11 generated lines and their alignment data. The opening question begins at 0 seconds and lands its key hook inside the first two seconds.
- Carried the approved phone, card, join QR, form, personal QR, and chair treatment into Turkish. Kept both faces clear during phone demonstrations and gave the worker a wider, separate entrance mark after the Arabic overlap feedback.
- Rendered the 53.013-second final MP4 and a 29-cue Turkish SRT. FFprobe confirmed 1080×1920, 60 fps, H.264/yuv420p and AAC stereo 48 kHz; the full MP4 decoded without errors. Reviewed the hook, card, join QR/form, worker entrance, personal QR, reward, and closing frames. Contact sheet: `remotion/output/previews/commercial-04/tr-review-final/contact-sheet.jpg`.
- Internal assessment: 8/10. Strong points are the immediate hook, clear product demonstration, and corrected staging. Keep the owner's Turkish rating pending; no perceptual listening or phoneme-level lip-sync review is claimed.

## Commercial #05 — owner-directed storefront and character correction (2026-12-08)

- **Observed problem:** Rendered shop labels read like subtitle cards; the customer carried a red strap and square black bag; overlapping scene groups briefly produced a doubled face; the walking pose did not clearly turn with the route.
- **Change:** Put localized names on physical fascia boards, removed both obstructive props, refined the head silhouette, mapped yaw to travel direction, and rendered the street/home groups exclusively across their transitions.
- **Evidence:** Re-rendered Arabic and Turkish, inspected final contact sheets and targeted hook/return frames, confirmed the final 1080×1920 60 fps H.264/AAC outputs, and decoded both complete files. Archived the preceding outputs before installing the revised MP4s.
- **Limit:** The character remains a stylized procedural 3D figure. Future work that needs more realism should change the model/rig and motion treatment rather than imply that proportion tweaks make it photoreal. No subjective sound review was made.

## Commercial #05 — route edition (2026-12-08)

- Built a second, independent #05 concept around a route that first passes the Wafa shop and then reverses when the customer remembers his loyalty progress. The pavement spline and localized physically mounted shop signs keep the marketing idea inside the scene rather than relying on a fabricated notification.
- Reused the original Arabic/Turkish narration and captions at their established timing; no English render or new voice generation. Added one restrained route-light cue at 0.34 s.
- Rendered both 45.013-second 1080×1920 60 fps H.264/AAC versions, checked metadata, decoded both complete files, and inspected the opening, story turn, late phone/card callback, and full contact sheets.
- **Limit:** The phone is clear of the face in the reviewed return frame, while the customer and shops remain procedural/stylized. Audio received technical decode review only, not perceptual audition. Route-edition owner feedback is pending.

## Commercial #06 — overhead route and wash visibility (2026-12-08)

- Started with a full overhead map so home, work, wash, route, and repeated drive-bys read as one connected idea. Kept the map view during the return choice to make the changed route legible.
- Final-frame review exposed an occluded car in the wash bay. Replaced the obscuring canopy structure with an open frame and verified the vehicle in rendered wash frames.
- Re-timed QR and card appearances to the localized speech cues and reduced crossfade ghosting. SRT captions follow returned character alignment and have no overlaps.
- Final Arabic/Turkish outputs pass TypeScript, FFprobe, and full FFmpeg decode checks. Contact sheets were reviewed. The render uses AAC 48 kHz stereo; loudness was measured. No perceptual audio audition is claimed.
- **Next improvement:** Add recognizable wash details (spray arches, brush silhouettes, water reflections) while preserving the overhead route and unobstructed car silhouette. Keep the return-phone demonstration voluntary unless Wallet relevance is verified in the actual product.
