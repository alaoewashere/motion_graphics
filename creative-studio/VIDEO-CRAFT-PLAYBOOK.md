# Wafa Arabic Video Craft Playbook

This is the reusable craft guide for Wafa Arabic videos. It turns project evidence, owner feedback, and useful ideas from Taqqa Lite into checks for future work. It is project memory, not model-weight training; apply it when this workspace and its files are available.

## Evidence labels

- **Owner feedback** means the owner explicitly requested or approved something. Keep the original note in `feedback/` and do not expand it into a broader preference without evidence.
- **Production lesson** means a finding from building or reviewing a Wafa render. Record what was actually checked; do not claim an audio audition, alignment, or visual check that did not happen.
- **Taqqa craft reference** means a transferable technique from the reviewed Taqqa Lite guides. Taqqa's Claude setup, brand, character rules, and pipeline are not Wafa requirements.
- **Inferred preference** means a tentative pattern. Keep it separate from explicit feedback and let later owner feedback confirm or correct it.

## Before planning

1. Read `creative-studio/AGENTS.md`, this file, `CREATIVE_MEMORY.md`, `BRAND_DNA.md`, `OWNER_PREFERENCES.md`, `CREATIVE_RULES.md`, the relevant `VIDEO_HISTORY.md` and `IMPROVEMENT_LOG.md` entries, plus the matching feedback, sound guide, and evaluation.
2. Confirm the audience, one main benefit, the truthful product proof, the intended Arabic dialect, the voice source, and one clear CTA.
3. Treat references as evidence about the requested quality or technique. Make an original Wafa scene; do not copy another creator's footage, character design, script, or audio.
4. Verify product claims and use approved Wafa assets. Label demo data and non-scannable QR art clearly.

## Opening: first two seconds

- Make frame 0 understandable and visually active: show the person, product, problem, or a meaningful action. Avoid an empty lead-in or logo-first opening.
- By the end of the first two seconds, the viewer should know what to look at and why to keep watching. Pair a short Iraqi Arabic hook with a matching visual event; where narration is used, make the opening work with sound off too.
- As a starting experiment, try a concise line (often seven words or fewer), then check it at phone size. This is a testable guideline from Taqqa's hook notes, not a fixed Wafa limit.
- Make the hook promise something the next scene can prove. Use curiosity, a familiar customer/shop problem, a clear result, or a quick product demonstration; avoid unsupported urgency or claims.
- Inspect the rendered frames at 0, 0.5, 1, and 2 seconds. Check readability, action, crop, captions, and whether the first beat leads naturally into the story.

## Story and pacing

- A useful default arc is hook → customer/shop problem → Wafa action → visible proof or progress → benefit → one CTA. Change the order when the story needs it, but keep the message truthful.
- Give each spoken idea one main visual beat. Reveal people, props, product UI, and progress as the line calls for them instead of placing every element at the start.
- Make actions literal and legible: show the QR, phone, visit, stamp, or reward at the moment the narration names it. Give the viewer time to understand each action before shifting focus.
- Use a new shot, camera move, pose, or meaningful state change when it advances the idea. Motion should explain, connect, or emphasize; movement without a story reason is not a substitute for pacing.
- Let the product payoff land on its spoken line. Verify that the UI and promise match the current product; use approved generic wording when a specific reward is not supported.

## Iraqi Arabic and screen text

- Use natural Iraqi phrasing for the intended audience; preserve the approved script and voice pronunciation. Keep one language per cut unless the brief says otherwise.
- Set Arabic right-to-left with a verified Arabic font and shaping. Keep words intact, avoid Arabic letter spacing and letter-by-letter scrambling, and inspect dots, punctuation, ligatures, and line breaks in rendered frames.
- Keep narration captions short, bottom-only, and fitted to the text, with contrast and safe margins. Do not duplicate the narration as a second large title. Product interface labels belong inside the pictured UI.
- Match each caption to the actual spoken phrase. Record whether timing is word-aligned, utterance-level, or provisional; never call clip-duration timing word- or phoneme-synced.
- Check the full-size render and a small-phone view. Arabic that looks correct in source code can still clip, collide with a face, or become too small in the final crop.

## Characters, props, phones, and QR

- Plan both world-space placement and final screen-space silhouettes. A character can be separate in 3D and still overlap another after camera framing or movement.
- Check the full action over time: entrances, speaking holds, handoffs, pullbacks, and exits. Preserve a visible gap between characters when they should not touch; do not judge collision from a single still.
- For chairs, verify the seat supports the body and the legs, feet, hands, and nearby cups make believable contact. A chair beside a standing pose does not read as seated.
- Keep phones at a believable, consistent scale. Put the QR or card inside the same phone presentation when the story calls for it; make it legible without covering faces or the central action. Mark demo QR graphics clearly.
- Keep one main focal point at a time. If a phone, QR, character, caption, and café sign all compete, reframe or stage their entrances instead of shrinking everything until it is unreadable.

## Sound and motion review

- Keep dialogue clear and at its approved source speed unless an explicitly approved adjustment is documented. Use only a few licensed effects, tied to visible actions and their materials. Silence is allowed; sound should not be added just to fill every pause.
- Treat meter readings and automated checks as technical evidence, not as listening. State plainly when the final mix has not been auditioned.
- Prefer deterministic, frame-driven animation and camera motion so the rendered video matches the preview. Inspect actual exported frames, not only source code or a live preview.
- Review a contact sheet and targeted frames, then decode/check the complete export and inspect audio/video metadata. Choose samples around transitions, dialogue, phone/QR actions, character contact, payoff, and ending. Broaden the review when any defect appears.

## Learning loop after each render

Keep a compact record with:

1. **Source:** date and evidence type (owner feedback, production finding, reference, or inference).
2. **Observation:** the specific moment or issue, with a timestamp/frame or file path where possible.
3. **Change:** what was changed and what was intentionally left alone.
4. **Check:** which final frames, contact sheets, streams, or audio were actually reviewed; list limits honestly.
5. **Reusable lesson:** one concrete check or technique to try next time, plus an open question if the evidence is incomplete.

After each rendered commercial, follow `creative-studio/AGENTS.md`: update the production/history and evaluation records, keep the owner's rating pending until supplied, and ask briefly for feedback in Iraqi Arabic. Save new feedback only after the owner replies. Keep explicit feedback separate from inferred preference. A corrected defect is a lesson to check for; it is not proof that the entire video received a numeric rating or that the model itself was retrained.

## Recent Wafa Stories lessons

- **Owner feedback, 2026-12-08:** use the same regular phone presentation for the loyalty card and QR; keep the QR readable without covering either guest; seat both guests on chairs. The existing direct-feedback record is `feedback/commercial-04-phone-seating-2026-12-08.md`.
- **Owner feedback, 2026-12-08:** the waiter still intersected the second character; correct that collision only, because the owner said the rest of the video was very beautiful and complete. The direct record is `feedback/commercial-04-worker-spacing-2026-12-08.md`.
- **Production lesson:** an earlier worker adjustment was not enough. The final correction moved the worker farther left and widened/reframed the worker shot. Check the rendered entrance, speaking hold, and pullback at multiple times; a gap in scene coordinates alone does not guarantee a gap on screen.
- Do not generalize this particular phone arrangement or seated staging to every Wafa video. Reuse it for this café episode and similar scenes when it serves the brief.

## What Taqqa Lite contributed

The complete Markdown set (55 files) was reviewed. The most useful Wafa craft references were `3-المهارة/reference/hooks.md`, `arabic-typography.md`, `pace.md`, `figure-kit.md`, `scene-kit.md`, `film-sound.md`, `story-formats.md`, `visual-design.md`, `reference-and-delivery.md`, and `planning-and-tracking.md`, along with the style examples and planning templates. They contribute opening design, whole-word Arabic treatment, scene-to-line matching, staging/contact checks, restrained sound, and a repeatable preview/revision loop. Use these as adaptable craft references alongside Wafa's own approvals, brand, product facts, and pipeline.

