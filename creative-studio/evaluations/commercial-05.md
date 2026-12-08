# Commercial 05 — Production Evaluation

**Status:** Arabic and Turkish final visual revisions rendered and inspected. The owner responded “لاباس جميل”; no numeric rating was supplied.

## Applied owner feedback

- Shop names are now localized textures mounted to the storefront fascia rather than floating subtitle-like overlays.
- Removed the red shoulder strap and square bag. Refined the head proportions and added ear/brow landmarks.
- Matched Y rotation to leftward/rightward travel. Only one scene's customer instance is rendered at a time, preventing the prior doubled-face overlap across the street/home cut.
- Added a short cream transition mask at the cut and a wide-to-close opening move that introduces both storefronts.

## Deliverables and checks

- `remotion/output/video/wafa-commercial-05-ar.mp4` and `remotion/output/video/wafa-commercial-05-tr.mp4`.
- Each file is 45.013 s, 1080×1920, 60 fps, H.264 video and AAC stereo at 48 kHz. FFprobe confirmed stream metadata and FFmpeg decoded both complete files without errors.
- SRT files remain unchanged: 20 Arabic and 23 Turkish cues. Voice, music, effects, and cue timing were carried over unchanged; no audio generation was needed.
- Final-render contact sheets and hook/scene-return frames were reviewed: `remotion/output/previews/commercial-05/final-fix-ar-contact.jpg`, `final-fix-tr-contact.jpg`, plus the matching hook and single-character frames.
- The earlier MP4s remain in `remotion/output/archive/commercial-05-before-storefront-character-fix/`.

## Self-evaluation

**Internal rating: 7.5/10.** The storefront labels now read as mounted shop signs, the blocking props are gone, and the reviewed return frames show one character with clearer travel-facing orientation. The main remaining visual limitation is the intentionally stylized, procedural low-poly model: proportion and rotation fixes improve clarity, but do not make it realistic. This score is an internal craft assessment, not the owner's rating. No perceptual audio audition or phoneme-level lip-sync check is claimed.
