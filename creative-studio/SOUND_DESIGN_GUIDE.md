# Sound Design Guide

- `remotion/public/audio/sfx/sfx-library.json` and `SFX_CATALOG.md` index all 68 supplied effects and preserve copies under `original/`.
- The supplied pack credits CC0 1.0. Keep `Ihsan-Free-SFX-Pack/CREDITS-CC0.md` with the project for creator/source history.
- Automated duration, level, and 10 ms RMS-envelope profiles are available; no perceptual audition is recorded. Audition selected cues in an audio editor before final publication when possible.
- Keep voiceover dominant and at its original speed. Use the existing Mixkit music only with its license/source note in `remotion/AUDIO-CREDITS.md`.
- Use only a few purposeful effects per reel. Avoid notifications as a feature claim, repeated whooshes, clipped impacts, and effects that mask speech.
- Keep proposed brand-signature sounds provisional pending owner approval.

Commercial #03 cue timing and purpose: `remotion/src/commercial-03/SOUND-CUES.md`.
- In Commercial #03 v3, a soft transition at 14.02 seconds marks the move from storefront to mirror; the scan sweep stays on the QR scan at 17.53 seconds. For future edits, attach effects to a visible action or story turn and let the narration remain clear.
- In Commercial #03 v4, five quiet stamp confirmations follow the sequential card fills, with a soft reward cue on the free-haircut reveal. Use repeated effects only when they reinforce visible, paced actions; keep each one under the voice.
- The Turkish Commercial #03 has an independent narration-timed cue sheet at `remotion/src/commercial-03/SOUND-CUES-TR.md`; do not reuse Arabic cue times when the Turkish voice pauses differently.
- Commercial #04's music, QR click, stamp pop, reward sparkle, and logo transition are listed in `remotion/src/commercial-04/SOUND-CUES.md`. The Arabic dialogue cut uses eleven utterance clips; its SFX follow the corresponding scene actions, but no word-level voice alignment or perceptual audition of the final effects/mix is recorded.
- The 2026-12-08 phone/QR/seating revision leaves the Arabic sound edit untouched. The AAC audio stream hash matches the preceding 53-second cut; this is a technical identity check, not a perceptual listening review.
- The 2026-12-08 worker-spacing correction also stream-copies that preceding AAC track into the new picture. The audio MD5 remains `7be8fe3ad8de8163249e0a443e2ad84c`; dialogue, music, and effects were not re-edited. This confirms stream identity only, not a perceptual audition.
- **Commercial #04 Turkish dialogue release (2026-12-08):** Eleven localized dialogue clips play at original speed, timed from their returned alignment data. The quiet licensed Mixkit bed (`audio/tears-of-joy-michael-ramir-c.mp3`) sits under the 53-second cut. The QR UI click starts at 40.25 s (0.45 s, volume 0.22); the final stamp pop at 41.513 s (0.7 s, volume 0.16); reward sparkle at 42.047 s (1.3 s, volume 0.12); and Wafa reveal whoosh at 47.41 s (1.4 s, volume 0.09). The MP4 AAC stream was fully decoded. No perceptual listening assessment was performed.

## Commercial #05 — visual revision carry-over (2026-12-08)

- The storefront and character correction changes picture only. Existing Arabic/Turkish narration, music, SFX, and cue timings are unchanged; no new audio was generated. Cue details remain in `remotion/src/commercial-05/SOUND-CUES.md`.
- Both final MP4 AAC tracks were fully decoded as part of whole-file validation, but the mix was not perceptually auditioned. Technical decoding is not a listening assessment.
- **Route edition:** Reuses the approved Arabic/Turkish narration, licensed bed, and existing action cues. A soft transition at 00:00.34 marks the pavement route lighting up (`soft-transition.wav`, 0.80 s, gain 0.075). See `remotion/src/commercial-05/SOUND-CUES-ROUTE.md`. Do not add a phone notification to this beat; the route is a visual storytelling device. Both final AAC tracks decoded fully; FFmpeg mean/max levels were −20.9/−1.5 dB Arabic and −21.8/−2.7 dB Turkish. No listening assessment is claimed.

## Commercial #06 — car-wash city route (2026-12-08)

- Uses approved Iraqi Arabic and Turkish narration, the low-volume Mixkit “Tears of Joy” bed, and six restrained action cues: city reveal, counter/route movement, QR scan, first stamp, return turn, and Wafa reveal. Localized times and source paths are in `remotion/src/commercial-06/SOUND-CUES.md`.
- Source effects are from project sounds derived from the user-supplied Ihsan Free SFX Pack (CC0); the music source and license are in `remotion/AUDIO-CREDITS.md`. Final levels measure −18.52 LUFS / −2.17 dBTP (Arabic) and −18.96 LUFS / −2.25 dBTP (Turkish).
- Both final AAC streams decode fully at 48 kHz stereo. These measurements and decode checks are technical; the finished mixes were not perceptually auditioned.
