#!/usr/bin/env python3
"""Generate small, original Wafa UI sounds using deterministic synthesis."""

from math import exp, pi, sin
from pathlib import Path
import struct
import wave

RATE = 48_000
OUT = Path(__file__).resolve().parents[1] / "public" / "audio" / "sfx"


def render(name: str, duration: float, notes: list[tuple[float, float, float, float, float]]) -> None:
    frames = int(RATE * duration)
    mono = [0.0] * frames
    for start, length, low, high, gain in notes:
        begin = max(0, int(start * RATE))
        end = min(frames, int((start + length) * RATE))
        count = max(1, end - begin)
        for index in range(begin, end):
            local = (index - begin) / RATE
            ratio = local / length
            frequency = low + (high - low) * ratio
            phase = 2 * pi * (low * local + (high - low) * local * local / (2 * length))
            attack = min(1.0, local / 0.012)
            envelope = attack * exp(-5.5 * ratio)
            mono[index] += gain * envelope * (sin(phase) + 0.16 * sin(phase * 2.01))
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / name
    with wave.open(str(path), "wb") as wav:
        wav.setnchannels(2)
        wav.setsampwidth(2)
        wav.setframerate(RATE)
        pcm = bytearray()
        for sample in mono:
            value = max(-0.92, min(0.92, sample))
            packed = struct.pack("<h", int(value * 32767))
            pcm.extend(packed)
            pcm.extend(packed)
        wav.writeframes(pcm)


render("scan-sweep.wav", 0.48, [
    (0.00, 0.35, 520, 1450, 0.30),
    (0.34, 0.13, 1450, 980, 0.24),
])
render("stamp-confirm.wav", 0.42, [
    (0.00, 0.18, 660, 660, 0.36),
    (0.07, 0.30, 990, 790, 0.20),
])
render("wallet-suggestion.wav", 0.78, [
    (0.00, 0.50, 740, 740, 0.24),
    (0.12, 0.52, 932, 932, 0.20),
    (0.24, 0.54, 1175, 1175, 0.16),
])
render("soft-transition.wav", 0.52, [
    (0.00, 0.42, 240, 1050, 0.18),
    (0.03, 0.38, 360, 1320, 0.11),
])
render("wafa-reveal.wav", 1.25, [
    (0.00, 0.86, 523, 523, 0.18),
    (0.10, 0.90, 659, 659, 0.15),
    (0.20, 1.00, 784, 784, 0.12),
])
print(f"Created original sound effects in {OUT}")
