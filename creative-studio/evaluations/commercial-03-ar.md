# Commercial #03 — Internal Evaluation

Assessment after export: the final MP4 was reviewed in a 16-frame contact sheet and at full resolution around the card progress scene. FFprobe checked both exports; FFmpeg decoded the soundtrack and measured its peak. This is a production review, not the owner's rating.

The original evaluation table and review notes below describe v2. Separate post-render sections record v3 and v4 checks.

| Category | Score | Evidence / limit |
|---|---:|---|
| Originality | 8 | The red path resolving from scattered salon choices is distinct from the reference's illustrated route. |
| Brand consistency | 9 | Official Wafa wordmark, black cat, palette, product-card imagery, and local Noto type are used. |
| Opening hook | 7 | The customer marker moves through several salon choices before the Wafa reveal. |
| Storytelling | 8 | Remembered progress visibly redirects the customer back to the same shop. |
| Emotional impact | 7 | The return path reads clearly; vector characters are less expressive than filmed performances. |
| Animation quality | 7 | Frame-driven path drawing, card movement, scanning and stamp arrival; restrained 2.5D rather than full 3D. |
| Visual composition | 8 | Vertical framing and product scenes remain legible in the inspected samples; the full timeline was not watched frame by frame. |
| Typography | 8 | RTL Arabic shaping, concise bottom-only captions, and content-fit backing. |
| Camera movement | 7 | Deterministic pushes and rotations support the story without pretending to be a live camera. |
| Product clarity | 8 | Shop QR, loyalty-card progress, owner setup, customer QR and stamp are shown with demo labels. |
| Sound design | 6 | Selective CC0 effects and licensed music are mixed under the voice; this environment did not allow perceptual audition. |
| Voiceover integrity | 8 | User-supplied recording retained at source speed; final AAC decodes and lasts 64 seconds with the video. Delivery quality was not perceptually judged. |
| Caption synchronization | 7 | 51 captions have valid, non-overlapping timings; timing follows the script and pauses, not forced ASR alignment. |
| Pacing | 8 | The 64-second cut follows the supplied 63.712625-second narration without speed-up. |
| Mobile readability | 8 | Large short captions and a fitted backing were checked in the vertical render samples. |
| Ending memorability | 8 | A light Wafa reveal with the official logo, cat, card, and connected path differs from the previous dark ending. |
| Overall production | 7 | The concept, product story, and brand language are coherent; more expressive character animation and an audio listen could raise polish. |

## Review notes

- Both files are H.264, 1080×1920, 60 fps, yuv420p, with 48 kHz stereo AAC, each 64 seconds.
- The captioned MP4 measures -1.2 dBFS maximum decoded peak and -20.9 dBFS mean volume; no clipping was detected in that decoded mix.
- The captioned version was checked across 16 sampled frames; the 1/5 card count was also reviewed at full resolution after correcting RTL number order.
- The 68-file CC0 catalog has no duplicate groups. `impact-02-impact-hit-at-soft-but-big-material.mp3` was flagged for full-scale decoded peaks and excluded from the edit.
- The reference MP4 is not included in either render. QR artwork and customer/shop data are illustrative.
- At the time of this initial evaluation, Turkish and English voice recordings had not been supplied; the Turkish version was subsequently completed below, while English remains pending.
- SFX and the final mix were not perceptually auditioned here. The owner rated v2 7/10 and later praised v3 (“جميل جدا”) without a numeric score; v4 feedback is pending.

## V3 post-render review

This is an internal production check, not the owner's score. V3 applies the 7/10 feedback with a moving 1–14 calendar, three sequential salon reveals, and a staged QR passage. The later v2 scenes were preserved.

- ESLint and TypeScript passed. FFprobe confirms both exports are 64 seconds, 1080×1920, 60 fps, H.264/yuv420p, and stereo AAC at 48 kHz.
- The 47-caption SRT was regenerated. The final MP4 contact sheet and targeted frames covering the revised opening and QR action were visually inspected.
- The captioned and clean exports' decoded audio hashes match. No claim of perceptual listening is made.
- V3 received positive qualitative feedback without a numeric score; use the two requested fixes as the v4 brief.

## V4 post-render review

This is an internal production check, not an owner rating. V4 animates the five-stamp completion and reward, then stages the two-weeks scene in time with the narration.

- ESLint and TypeScript passed. FFprobe confirms 64 seconds, 1080×1920, 60 fps, H.264/yuv420p, stereo AAC at 48 kHz for both exports.
- The 47-caption SRT is valid and non-overlapping. The captioned and clean exports' decoded audio hashes match.
- Inspected a full contact sheet, a focused sheet covering seconds 22–35, and targeted final-render frames around the reward and the staged scene. No perceptual audio audition is claimed.
- The owner's v4 rating is pending.

## Arabic logo revision and Turkish final review

This is a technical and visual review, not the owner's rating.

- The official black Wafa cat-and-wordmark is visibly positioned above the light storefront in the Arabic revision and Turkish cut. The prior Arabic render and source are archived.
- Turkish output is 70.4 seconds, 1080×1920, 60 fps, H.264/yuv420p, with stereo AAC at 48 kHz. The supplied 70.269375-second voice file is retained at original speed.
- Captioned and clean Turkish exports decode to the same audio MD5 (`ee5389fd2847ea7d42a868467feace53`). The SRT has 61 captions; all start/end ranges are valid and no cues overlap.
- Inspected the Turkish final-render contact sheet and targeted frames at the shop logo, owner setup, completed reward, and brand ending. The owner card fits inside the phone; the fifth stamp appears with “bir damga ekliyor.”
- The rendered Turkish mix measures -23.3 dBFS mean and -3.9 dBFS maximum sample peak. This is a technical level check; no perceptual listening is claimed.
- The owner's feedback on the logo revision and Turkish version is pending.
