# Commercial #05 — Route Edition Evaluation

**Date:** 2026-12-08  
**Status:** Arabic and Turkish renders complete; owner feedback pending.  
**Internal assessment:** 7.5/10 (not an owner rating).

## What works

- The spoken hook and first caption begin at frame zero in both languages. The opening at 1.2 seconds establishes both storefronts and their names on the fascia, then moves closer to the customer.
- The route is part of the pavement: it passes the Wafa flower shop on the way to the neighboring business and reverses toward Wafa at the choice beat. The 12-second frame confirms the customer turns toward the Wafa storefront.
- The phone/card callback at 35 seconds sits beside the customer without crossing the face. Both contact sheets show the story, separate join and stamp QR actions, home/calendar passage, return, and brand close.
- Product claims stay qualified: demo QR is visibly non-scannable; card stays in the wallet only while active and not removed; no guaranteed location alert or automatic win-back message appears.

## What limits the score

- The procedural 3D customer and storefronts read as a designed miniature, not realistic people or a high-detail cinematic set. More natural body mechanics and richer material/lighting work would improve the next 3D pass.
- The route is a restrained light-marker path rather than a physically tracked camera move. It reads clearly in the inspected frames, but the concept could gain more emotional impact from a closer customer reaction before the turn.
- Sound was verified technically, not auditioned by listening. FFmpeg volume analysis reports Arabic mean/max of −20.9/−1.5 dB and Turkish −21.8/−2.7 dB; this does not assess voice naturalness, balance by ear, or effect quality.

## Validation record

- Arabic: `remotion/output/video/wafa-commercial-05-route-ar.mp4`; Turkish: `remotion/output/video/wafa-commercial-05-route-tr.mp4`.
- Both: 45.013 s, 1080×1920, 60 fps, H.264 video, AAC stereo at 48 kHz. FFprobe confirmed metadata and FFmpeg decoded the full MP4s without errors.
- Standalone subtitles: `remotion/output/subtitles/commercial-05-route/wafa-commercial-05-route-ar.srt` (20 ordered, non-overlapping cues ending at 42.610 s) and `...-tr.srt` (23 cues ending at 43.650 s).
- `npm run lint` passed. Reviewed both final contact sheets and rendered frames at 1.2 s, 12.0 s, and 35.0 s. The final sound mix was not perceptually auditioned; no phoneme-level lip-sync claim is made.

Owner feedback and rating for this alternate route edition remain pending.
