# WAFA Stories Episode 01 — Turkish cut

**Status:** Final Turkish dialogue version rendered and reviewed on 2026-12-08. Owner rating is pending.

**Format:** 9:16 · 1080×1920 · 60 fps · 53 seconds. Final file: `remotion/output/video/wafa-commercial-04-coffee-tr.mp4`.

**Hook and promise:** At frame zero, the friend asks “Ali, yine mi aynı kahveci?” The question lands within the first 1.6 seconds. Abu explains that each coffee brings him closer to a reward, then shows the café card and the simple join flow.

**Scene order and timing:**

1. Café opening and repeated-visit question — 0–4.24 s.
2. Loyalty explanation and friend’s reaction — 4.24–13.83 s.
3. Loyalty card on phone — 13.83–24.66 s.
4. No-app join explanation, café QR, and form — 24.66–33.68 s.
5. One stamp left — 33.68–37.83 s.
6. Worker serves coffee — 37.83–40.25 s.
7. Customer QR scan — 40.25–40.70 s.
8. Final stamp and reward — 40.70–42.90 s.
9. Friend’s question and Abu’s reply — 42.90–47.01 s.
10. Wafa Stories closing card — 47.01–53.00 s.

**Dialogue and timing source:** Eleven Turkish ElevenLabs clips, measured at original speed, are in `remotion/public/audio/commercial-04/tr/`. The selected takes, voices, and returned word alignments are in `remotion/voiceovers/commercial-04/tr-TR/utterance-manifest.json`. Roles: Erdo as friend, Ali Ay as Abu, Enes as worker, and Barıs as narrator; Barıs was used after the requested Mert Can voice ID did not resolve. The Turkish SRT is `remotion/output/subtitles/commercial-04/wafa-stories-episode01-tr.srt` (29 short grouped cues, ordered and non-overlapping).

**Visual direction:** Both guests sit on chairs. Use the same phone shell for the loyalty card, café join QR, form, and personal stamp QR. Keep the phone between the guests, with both faces visible. The café join QR is labeled “DEMO” and “Gerçek QR kodu değildir.” Give the waiter a separate left-side screen-space mark and wider camera framing so he does not intersect either guest. Keep QR actions distinct: join QR first, customer stamp QR later.

**Sound:** Low licensed Mixkit music bed underneath dialogue. A quiet UI click marks the customer QR, followed by a final stamp pop, reward sparkle, and restrained Wafa reveal whoosh. Exact cue timings are in `remotion/src/commercial-04/Commercial04.tsx` and summarized in `creative-studio/SOUND_DESIGN_GUIDE.md`.

**Review and limits:** FFprobe confirms a 53.013-second H.264/yuv420p video at 1080×1920/60 fps with AAC stereo at 48 kHz; FFmpeg decoded the full file. Reviewed the hook, phone/card, join QR and form, worker entrance, personal QR, reward, and close. Contact sheet and full-resolution review frames are in `remotion/output/previews/commercial-04/tr-review-final/`. No perceptual audio audition or phoneme-level lip-sync verification is claimed. Internal self-rating: 8/10. Owner rating: pending.
