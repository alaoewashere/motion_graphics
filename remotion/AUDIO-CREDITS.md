# Audio asset

- **Track:** “Tears of Joy” by Michael Ramir C.
- **Source:** [Mixkit](https://mixkit.co/free-stock-music/tag/lifestyle/)
- **License:** [Mixkit Stock Music Free License](https://mixkit.co/license/modal/musicFree/)
- **Use in this project:** Low-volume instrumental bed across the 55-second commercial, with short fades at the start and end and brief lifts between narration lines.

The Mixkit Free Music License permits commercial and non-commercial use in social media posts and online marketing ads. It does not permit use in CDs/DVDs, video games, or TV/radio broadcasts. Attribution is not required; this note records the source for the project.

## Commercial #05 audio

- **Arabic narration:** ElevenLabs voice `Arafat Almnshid - Social media` (`7N1xLmvR6jQolMXWRhvT`), generated once at the approved `eleven_v4` model and original speed. Returned character alignment is preserved beside the MP3.
- **Turkish narration:** ElevenLabs voice `Barıs - Warm Turkish Narrator` (`32QWzFeRNc1We22vaf76`), generated once at the approved `eleven_v4` model and original speed. Returned character alignment is preserved beside the original MP3. A separate `voiceover-mix.mp3` applies +2.9 dB gain to bring the quieter source closer to the Arabic mix; the original remains unchanged.
- **Music:** “Tears of Joy” by Michael Ramir C. from Mixkit, at low level with opening and closing fades. License/source details are recorded above.
- **Sound effects:** The project's curated `soft-transition.wav`, `scan-sweep.wav`, `stamp-confirm.wav`, and `wafa-reveal.wav` cues. Their source effects are from the user-supplied Ihsan Free SFX Pack, credited CC0 1.0 in `../Ihsan-Free-SFX-Pack/CREDITS-CC0.md`; cue timings and levels are in `src/commercial-05/SOUND-CUES.md`.
- **Mix review:** Narration alignment, stream presence, codec, duration, and measured levels are checked technically. A technical check does not establish perceptual approval; owner listening feedback is pending.

## Commercial #03 audio

- **Voiceover:** User-supplied Iraqi Arabic recording, preserved at its original speed and duration. No generated replacement voice was used.
- **Turkish voiceover:** User-supplied recording `ElevenLabs_2026-12-07T16_24_08_Mustafa Silici - Voice Actor_pvc_s50_sim75_v4.mp3`, copied to `public/audio/tr/commercial-03-voiceover.mp3` and retained at its original speed. No generated replacement voice was used.
- **Sound effects:** Selected from the user-supplied Ihsan Free SFX Pack. Its supplied credits identify CC0 1.0 licensing; see `../Ihsan-Free-SFX-Pack/CREDITS-CC0.md`. Original files are preserved in `public/audio/sfx/original/`, and cue timings are listed in `src/commercial-03/SOUND-CUES.md`.
- **Turkish cue timings:** `src/commercial-03/SOUND-CUES-TR.md` lists the localized action and transition cues.
- **Review limitation:** Technical file and level analysis was completed, but the individual effects and final mix were not perceptually auditioned in this environment.

## Commercial #06 car-wash audio

- **Narration:** Iraqi Arabic uses the approved Arafat Almnshid voice; Turkish uses the approved Barış warm Turkish narrator. Voice configuration and original generated MP3/alignment files are in `src/commercial-06/voice-config.json` and `public/commercial-06/{ar,tr}/`.
- **Music:** “Tears of Joy” by Michael Ramir C. from Mixkit, under the Mixkit Stock Music Free License; kept low beneath narration and faded at the end.
- **Sound effects:** `soft-transition.wav` for the opening, a quiet whoosh for the illustrative counter/route, `scan-sweep.wav` for the join QR, `stamp-confirm.wav` for the first stamp, a restrained whoosh for the return turn, and `wafa-reveal.wav` for the end card. Source effects are from the project's user-supplied Ihsan Free SFX Pack, credited CC0 1.0 in `../Ihsan-Free-SFX-Pack/CREDITS-CC0.md`. Exact Arabic/Turkish cue times and gains are in `src/commercial-06/SOUND-CUES.md`.
- **Review:** Final stereo AAC is 48 kHz. Measured loudness is −18.52 LUFS / −2.17 dBTP (Arabic) and −18.96 LUFS / −2.25 dBTP (Turkish). Full audio/video decode succeeded; the mixed audio was not perceptually auditioned.
