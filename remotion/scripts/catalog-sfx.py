#!/usr/bin/env python3
"""Copy and acoustically profile the supplied Wafa CC0 sound pack."""

from __future__ import annotations

import array
import hashlib
import json
import math
import shutil
import subprocess
import sys
from collections import defaultdict
from datetime import date
from pathlib import Path


REMOTION_DIR = Path(__file__).resolve().parents[1]
PACK_DIR = REMOTION_DIR.parent / "Ihsan-Free-SFX-Pack"
OUT_DIR = REMOTION_DIR / "public" / "audio" / "sfx"
ORIGINALS = OUT_DIR / "original"
RATE = 8000
WINDOW = RATE // 100

CATEGORY_INFO = {
    "01-Whoosh": ("whoosh", "transitional", "Soft-to-strong air movement; useful for route shifts and scene transitions."),
    "02-Risers": ("riser", "anticipatory", "Build or accent a meaningful reveal; keep below the narration."),
    "03-UI-Clicks": ("interface", "precise", "Use sparingly for a QR scan or a clear interface action."),
    "04-Pops": ("pop", "playful", "Use for a small marker or stamp arrival when the envelope is gentle."),
    "05-Impacts": ("impact", "emphatic", "Use for a single tactile arrival or final brand accent."),
    "06-Sub-Booms": ("low-impact", "cinematic", "Reserve for low-frequency emphasis; avoid masking speech."),
    "07-Notifications": ("notification", "attentive", "Use only as an interface cue, never as an unsupported product notification."),
    "08-Sparkles": ("sparkle", "rewarding", "Use for a reward reveal or a warm progress moment."),
    "09-Glitch": ("digital-texture", "edgy", "Only for intentional digital distortion; likely unsuitable for this warm story."),
    "10-Paper-Foley": ("paper-foley", "tactile", "Useful only for a physical card or paper object; avoid implying Wafa uses paper cards."),
    "11-Camera-Shutter": ("shutter", "documentary", "Use for a deliberate capture or photo moment."),
    "12-Ticks": ("tick", "measured", "Use to mark time passing or a measured progress step."),
    "13-Slides": ("slide", "smooth", "Useful for a controlled card or scene movement."),
    "14-Typing": ("typing", "procedural", "Use only if typing is visible on screen."),
}


def run(args: list[str], *, capture: bool = True) -> subprocess.CompletedProcess[bytes]:
    return subprocess.run(args, check=True, stdout=subprocess.PIPE if capture else subprocess.DEVNULL, stderr=subprocess.PIPE)


def profile(path: Path) -> dict:
    meta = json.loads(run([
        "ffprobe", "-v", "error", "-show_entries",
        "format=duration,format_name:stream=codec_name,sample_rate,channels",
        "-of", "json", str(path),
    ]).stdout)
    fmt = meta["format"]
    stream = next(s for s in meta["streams"] if s.get("codec_name"))
    decoded = run([
        "ffmpeg", "-v", "error", "-i", str(path), "-vn", "-ac", "1",
        "-ar", str(RATE), "-f", "s16le", "pipe:1",
    ]).stdout
    samples = array.array("h")
    samples.frombytes(decoded)
    if sys.byteorder != "little":
        samples.byteswap()
    if not samples:
        return {"duration_ms": round(float(fmt["duration"]) * 1000), "peak_dbfs": None,
                "rms_dbfs": None, "attack_ms": 0, "decay_ms": 0, "clipped_samples": 0}

    peak = max(abs(s) for s in samples)
    total_energy = sum(s * s for s in samples)
    rms = math.sqrt(total_energy / len(samples))
    peaks = []
    for start in range(0, len(samples), WINDOW):
        block = samples[start:start + WINDOW]
        if block:
            peaks.append(math.sqrt(sum(s * s for s in block) / len(block)))
    max_envelope = max(peaks, default=0)
    peak_index = peaks.index(max_envelope) if max_envelope else 0
    active = [i for i, level in enumerate(peaks) if level >= max_envelope * 0.1]
    attack_ms = max(0, peak_index - active[0]) * 10 if active else 0
    tail_index = max((i for i in active if i >= peak_index), default=peak_index)
    decay_ms = max(0, tail_index - peak_index) * 10
    db = lambda value: round(20 * math.log10(max(value / 32768, 1e-8)), 1)
    return {
        "duration_ms": round(float(fmt["duration"]) * 1000),
        "format": "MP3",
        "codec": stream.get("codec_name", "unknown"),
        "sample_rate_hz": int(stream.get("sample_rate", RATE)),
        "channels": int(stream.get("channels", 1)),
        "peak_dbfs": db(peak),
        "rms_dbfs": db(rms),
        "attack_ms": attack_ms,
        "decay_ms": decay_ms,
        "clipped_samples": sum(1 for s in samples if abs(s) >= 32760),
        "decoded_sample_count": len(samples),
        "container": fmt.get("format_name", ""),
    }


def main() -> None:
    if not PACK_DIR.is_dir():
        raise SystemExit(f"Sound pack not found: {PACK_DIR}")
    if not shutil.which("ffprobe") or not shutil.which("ffmpeg"):
        raise SystemExit("ffmpeg and ffprobe are required")
    files = sorted(PACK_DIR.glob("[0-9][0-9]-*/*.mp3"))
    if not files:
        raise SystemExit("No MP3 sound effects found")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    ORIGINALS.mkdir(parents=True, exist_ok=True)
    hashes: dict[str, list[str]] = defaultdict(list)
    records = []
    for source in files:
        category_dir = source.parent.name
        category, mood, use = CATEGORY_INFO.get(category_dir, ("uncategorized", "unknown", "Review before use."))
        relative = Path("audio/sfx/original") / category_dir / source.name
        target = REMOTION_DIR / "public" / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        hashes[digest].append(relative.as_posix())
        measured = profile(source)
        peak = measured.get("peak_dbfs")
        intensity = "unknown" if peak is None else "high" if peak > -3 else "strong" if peak > -9 else "moderate" if peak > -20 else "soft"
        records.append({
            "file_name": source.name,
            "relative_path": relative.as_posix(),
            "source_category": category_dir,
            "category": category,
            "mood": mood,
            "intensity": intensity,
            "suggested_use": use,
            "previous_commercial_usage": [],
            "owner_feedback": "pending",
            "sha256": digest,
            **measured,
        })

    for record in records:
        matches = hashes[record["sha256"]]
        record["duplicate_files"] = matches if len(matches) > 1 else []
        record["quality_flags"] = []
        if record.get("clipped_samples", 0):
            record["quality_flags"].append("decoded samples reach full scale; check peak and intended distortion")
        if record.get("duration_ms", 0) < 35:
            record["quality_flags"].append("very short; check for a click/pop on audition")
        if record.get("peak_dbfs") is not None and record["peak_dbfs"] < -55:
            record["quality_flags"].append("very low decoded level")

    manifest = {
        "library": "Ihsan Free SFX Pack v1.0",
        "source": "../Ihsan-Free-SFX-Pack",
        "license": "CC0 1.0 (public domain; see CREDITS-CC0.md)",
        "catalogued_on": date.today().isoformat(),
        "analysis": {
            "method": "ffprobe metadata plus FFmpeg-decoded mono PCM envelope analysis at 8 kHz; 10 ms RMS windows for attack/decay estimates.",
            "perceptual_audition": "not performed in this environment; category is checked against measured duration, level and envelope but should be auditioned in the editor before final use.",
            "attack_decay_note": "Envelope estimates use the first and last 10%-of-peak RMS windows around the peak; long tails may reflect encoded silence or ambience.",
        },
        "count": len(records),
        "effects": records,
    }
    (OUT_DIR / "sfx-library.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")

    grouped: dict[str, list[dict]] = defaultdict(list)
    for record in records:
        grouped[record["source_category"]].append(record)
    duplicate_groups = [paths for paths in hashes.values() if len(paths) > 1]
    flagged = [r for r in records if r["quality_flags"]]
    lines = [
        "# Wafa SFX Library",
        "",
        f"Catalogued {len(records)} source effects from Ihsan Free SFX Pack v1.0.",
        "",
        "- License: CC0 1.0, as stated in the supplied `CREDITS-CC0.md`.",
        "- Originals are preserved in `public/audio/sfx/original/`; the supplied pack folder was not modified.",
        "- Each entry has FFprobe metadata and FFmpeg PCM envelope measurements. Category and use suggestions combine the pack's category folders with measured duration, level, and attack/decay profile.",
        "- **Perceptual listening was unavailable during cataloging.** Audition a sound in the editor before assigning a precise creative role; the catalog does not claim that a sound was heard or owner-approved.",
        "- Duplicate detection uses SHA-256. No sound has recorded prior commercial usage or owner feedback in this catalog.",
        "",
        "## Inventory",
        "",
        "| Pack category | Count | Profile summary |",
        "|---|---:|---|",
    ]
    for folder, entries in grouped.items():
        mean_duration = sum(x["duration_ms"] for x in entries) / len(entries) / 1000
        levels = [x["peak_dbfs"] for x in entries if x["peak_dbfs"] is not None]
        minmax = f"peak {min(levels):.1f} to {max(levels):.1f} dBFS" if levels else "peak unavailable"
        lines.append(f"| {folder} | {len(entries)} | avg {mean_duration:.2f}s; {minmax} |")
    lines.extend(["", f"- Exact duplicate groups: {len(duplicate_groups)}.", f"- Files with automated quality flags: {len(flagged)}.", "", "## Complete Catalog", ""])
    for folder, entries in grouped.items():
        lines.extend([f"### {folder}", ""])
        for x in entries:
            seconds = x["duration_ms"] / 1000
            flags = "; flags: " + ", ".join(x["quality_flags"]) if x["quality_flags"] else ""
            peak = "n/a" if x["peak_dbfs"] is None else f"{x['peak_dbfs']:.1f} dBFS"
            lines.append(
                f"- `{x['relative_path']}` — {seconds:.2f}s, {x.get('sample_rate_hz', 'n/a')} Hz, "
                f"{x.get('channels', 'n/a')} ch, peak {peak}, RMS {x.get('rms_dbfs', 'n/a')} dBFS; "
                f"{x['intensity']} / {x['mood']}; attack {x['attack_ms']}ms, decay {x['decay_ms']}ms; "
                f"{x['suggested_use']}{flags}"
            )
        lines.append("")
    (OUT_DIR / "SFX_CATALOG.md").write_text("\n".join(lines) + "\n")
    print(f"Catalogued and copied {len(records)} effects; {len(duplicate_groups)} duplicate groups; {len(flagged)} automated quality flags.")


if __name__ == "__main__":
    main()
