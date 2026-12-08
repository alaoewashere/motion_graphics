#!/usr/bin/env python3
"""Write standalone SRT subtitle files from localized caption JSON."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REMOTION = ROOT / "remotion"
OUTPUT = ROOT / "output" / "subtitles"
TIMES = json.loads((REMOTION / "src" / "locales" / "caption-timing.json").read_text())
AR_TIMES = json.loads((REMOTION / "src" / "locales" / "caption-timing-ar.json").read_text())
TR_CAPTIONS = json.loads((REMOTION / "src" / "locales" / "caption-timing-tr.json").read_text())


def srt_time(seconds: float) -> str:
    milliseconds = round(seconds * 1000)
    hours, milliseconds = divmod(milliseconds, 3_600_000)
    minutes, milliseconds = divmod(milliseconds, 60_000)
    seconds, milliseconds = divmod(milliseconds, 1000)
    return f"{hours:02}:{minutes:02}:{seconds:02},{milliseconds:03}"


OUTPUT.mkdir(parents=True, exist_ok=True)
for locale, suffix in (("ar-IQ", "ar"), ("tr-TR", "tr"), ("en-US", "en")):
    data = json.loads((REMOTION / "src" / "locales" / f"{locale}.json").read_text())
    if locale == "ar-IQ":
        entries = [(text, start, end) for text, (start, end) in zip(data["captions"], AR_TIMES)]
    elif locale == "tr-TR":
        entries = [(caption["text"], caption["startMs"] / 1000, caption["endMs"] / 1000) for caption in TR_CAPTIONS]
    else:
        entries = [(text, start, end) for text, (start, end) in zip(data["captions"], TIMES)]
    blocks = []
    for index, (text, start, end) in enumerate(entries, start=1):
        blocks.append(f"{index}\n{srt_time(start)} --> {srt_time(end)}\n{text}")
    (OUTPUT / f"wafa-commercial-{suffix}.srt").write_text("\n\n".join(blocks) + "\n")
print(f"Wrote Arabic, Turkish, and English SRT files to {OUTPUT}")
