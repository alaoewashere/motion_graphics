# Commercial 04 — Production Evaluation

**Status:** Arabic dialogue cut revised and visually inspected; the owner rated the dialogue and latest full Arabic video 10/10 (2026-12-08). Turkish dialogue cut is now rendered and reviewed. English remains a visual animatic without dialogue. The Turkish owner rating is pending.

## Confirmed source facts

- The supplied reference is 53.90 seconds, 576 × 1024, 30 fps, with AAC stereo audio. A contact sheet was reviewed for café atmosphere, character interaction, close-ups, card reveal, and reward progression. Reference footage and audio were not reused.
- Wafa supports the coffee stamp icon and a configurable 1–10 threshold (default five).
- The current product reward wording is barber-specific. The commercial uses generic “المكافأة جاهزة” copy and does not promise a configurable free-coffee reward.
- The supplied effects catalog and licensing notes were reviewed. The final mix has not received a perceptual listening review.

## Arabic production

- Original procedural 3D café, three original dialogue characters, official Wafa cat, and camera beats are in `remotion/src/commercial-04/`.
- Eleven separate Iraqi Arabic Eleven v4 clips were generated, one take per utterance, using the owner's delegated voice choice. Clip files are in `remotion/public/audio/commercial-04/ar/`; voice settings and measured durations are recorded in `remotion/voiceovers/commercial-04/ar-IQ/dialogue-manifest.json`.
- The preceding approved cut is `remotion/output/video/wafa-commercial-04-coffee-ar.mp4`; the latest worker-spacing correction is `remotion/output/video/wafa-commercial-04-coffee-ar-worker-fix.mp4`: 53 seconds, 1080×1920, 60 fps, H.264/yuv420p, AAC stereo at 48 kHz. It contains dialogue, licensed music, timed effects, and embedded Arabic captions. The earlier 66-second cut and prior revisions are preserved in their archive folders.
- `remotion/output/subtitles/commercial-04/wafa-stories-episode01-ar.srt` contains 33 utterance-paced cues. Caption timing follows measured clip durations; it is not word- or phoneme-aligned. Character animation has no phoneme-based lip sync. Two long clips use modest playback-rate adjustments documented in the manifest.
- FFprobe confirmed the final streams and format. The final contact sheet was inspected, including the QR action, 4/5-to-5/5 card progress, reward payoff, and brand close. No subjective audio quality claim is made.

## Remaining versions and release checks

- Turkish dialogue release is complete. English remains a visual animatic without character dialogue under `remotion/output/previews/commercial-04/`.
- The Turkish owner rating remains pending. This is separate from the Arabic 10/10 rating.

## Follow-up phone and seating revision — 2026-12-08

- Applied the owner's request to replace the oversized phone/card prop with the same phone UI used for the join form, put the café QR in that phone, keep the guests visible, and seat them on café chairs.
- Used one 320×650 phone frame for the loyalty card, join QR, join form, and personal stamp QR. Kept the QR disclosure visible. Spaced the guests to the sides and widened the wide shot so their faces remain unobstructed; added a seated pose and chairs.
- Reviewed nine representative final frames, including the establishing shot, card, join QR, join form, 4/5 and 5/5 card states, personal QR, and end frame. FFprobe confirmed the 53-second H.264/yuv420p 1080×1920 60 fps video and AAC stereo 48 kHz audio; FFmpeg decoded the full file. The AAC stream MD5 matches the preceding 53-second cut, so this revision changes picture only.
- **Internal self-rating: 8/10 for this visual revision.** The requested phone consistency, QR clarity, face visibility, and chair staging are present in reviewed frames. Remaining limit: the frame review is sampled, and no perceptual listening review was performed. This is not the owner's video rating.
- Full-video owner rating: pending.

## Follow-up worker-spacing correction — 2026-12-08

- Applied the owner's note that the waiter still entered the second character's body. Changed only the worker's spatial mark and the camera framing for the worker shot; the waiter is now fully visible at the left with a clear gap from the seated friend.
- Reviewed final rendered frames at 34.7, 35.25, 36.1, and 36.5 seconds. The final file is 53.000 seconds at 1080×1920, 60 fps, H.264 video and AAC stereo 48 kHz. FFmpeg decoded the whole file without errors.
- Stream-copied the AAC track from the preceding 53-second cut; the final audio MD5 matches exactly. The dialogue, music, effects, and captions were not edited. This is a stream-identity check, not a perceptual listening review.
- Review frame: `remotion/output/previews/commercial-04/wafa-commercial-04-worker-fix-35.25s.png`.
- At the time of this worker-spacing note, the owner had said the rest of the video was “جدا جميل وكامل”; the numeric full-video rating was supplied later and is recorded below.

## Owner's full-video rating — 2026-12-08

- The owner rated the latest Arabic full video **10/10** and described it as beautiful. This is separate from the earlier 10/10 dialogue rating. Exact note: `creative-studio/feedback/commercial-04-full-video-rating-2026-12-08.md`.
- The owner requested the Turkish version. Its visual animatic and localized text already exist; Turkish dialogue and final audio timing are not yet produced.

## Turkish dialogue release — 2026-12-08

- Integrated all 11 Turkish clips at original speed. Friend: Erdo; Abu: Ali Ay; café worker: Enes; narrator: Barıs, used after the requested Mert Can voice ID failed to resolve. The selected voices and returned alignments are recorded in `remotion/voiceovers/commercial-04/tr-TR/utterance-manifest.json`.
- The first spoken line is “Ali, yine mi aynı kahveci?” at time zero; the hook question is fully delivered within 1.6 seconds. Scene boundaries follow the Turkish performances: opening 0–4.24 s, card 13.83–24.66 s, join flow 24.66–33.68 s, worker 37.83–40.25 s, personal QR 40.25–40.70 s, reward 40.70–42.90 s, Wafa close from 47.01 s.
- Kept the two guests seated, used the same phone shell for card and both QR flows, and framed the phone between their faces. The public join QR includes the Turkish demo/non-real-code disclosure. The waiter is fully separated at the left in the reviewed entrance frame.
- Final MP4: `remotion/output/video/wafa-commercial-04-coffee-tr.mp4`, 53.013 s, 1080×1920, 60 fps, H.264 High/yuv420p, AAC stereo 48 kHz, 16,229,383 bytes. FFmpeg decoded it fully. The Turkish SRT at `remotion/output/subtitles/commercial-04/wafa-stories-episode01-tr.srt` has 29 ordered, non-overlapping caption groups, ending at 52.810 s.
- Reviewed the final contact sheet and full-resolution hook (0.8 s), join QR (30.8 s), and waiter entrance (38.2 s). Other sampled frames cover the card, form, personal QR, reward, and close. No perceptual listening review or phoneme-level lip sync is claimed.
- **Internal self-rating: 8/10.** The hook, Turkish narrative, product UI, and spatial separation are clear. A stronger rating would require perceptual audio review and finer mouth-sync verification. This is not the owner's rating.
- **Owner's Turkish full-video rating:** pending.
