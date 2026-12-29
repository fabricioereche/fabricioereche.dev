#!/usr/bin/env python3
"""Dry-run TTS worker: emits short sine WAVs without loading any model."""
from __future__ import annotations

import json
import math
import sys
import wave

import struct


def reply(obj: dict) -> None:
    sys.stdout.write(json.dumps(obj) + "\n")
    sys.stdout.flush()


def write_sine_wav(path: str, duration_sec: float = 0.35, freq: float = 440.0, sr: int = 24000) -> float:
    n = int(sr * duration_sec)
    with wave.open(path, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        for i in range(n):
            sample = int(8000 * math.sin(2 * math.pi * freq * i / sr))
            w.writeframes(struct.pack("<h", sample))
    return duration_sec


def main() -> None:
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        req = json.loads(line)
        cmd = req.get("cmd")
        if cmd == "init":
            reply({"ok": True, "event": "ready", "loadSec": 0})
        elif cmd == "set_voice":
            reply({"ok": True, "event": "voice_set", "promptSec": 0})
        elif cmd == "generate":
            out_wav = req["outWav"]
            dur = write_sine_wav(out_wav, duration_sec=0.25 + (hash(req.get("text", "")) % 5) * 0.05)
            reply(
                {
                    "ok": True,
                    "event": "generated",
                    "id": req.get("id"),
                    "outWav": out_wav,
                    "durationSec": dur,
                    "genSec": 0.01,
                    "sampleRate": 24000,
                }
            )
        elif cmd == "shutdown":
            reply({"ok": True, "event": "shutdown"})
            break
        else:
            reply({"ok": False, "error": f"Unknown cmd: {cmd}"})


if __name__ == "__main__":
    main()