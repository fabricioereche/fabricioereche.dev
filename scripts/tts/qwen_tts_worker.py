#!/usr/bin/env python3
"""Line-delimited JSON worker: load Qwen3-TTS once, synthesize many sentences."""
from __future__ import annotations

import json
import sys
import time

import soundfile as sf
import torch
from qwen_tts import Qwen3TTSModel

model: Qwen3TTSModel | None = None
prompt = None
language: str | None = None


def reply(obj: dict) -> None:
    sys.stdout.write(json.dumps(obj, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def set_voice(ref_audio: str, ref_text: str, lang: str) -> float:
    global model, prompt, language
    assert model is not None
    language = lang
    t0 = time.time()
    prompt = model.create_voice_clone_prompt(ref_audio=ref_audio, ref_text=ref_text)
    return round(time.time() - t0, 2)


def handle_init(req: dict) -> None:
    global model, prompt, language
    model_id = req.get("model", "Qwen/Qwen3-TTS-12Hz-0.6B-Base")
    threads = int(req.get("torchThreads", 8))
    torch.set_num_threads(threads)
    t0 = time.time()
    if model is None:
        model = Qwen3TTSModel.from_pretrained(model_id, device_map="cpu", dtype=torch.float32)
        load_sec = round(time.time() - t0, 2)
    else:
        load_sec = 0
    prompt_sec = set_voice(req["refAudio"], req["refText"], req["language"])
    reply({"ok": True, "event": "ready", "loadSec": load_sec, "promptSec": prompt_sec})


def handle_set_voice(req: dict) -> None:
    if model is None:
        reply({"ok": False, "error": "Worker not initialized"})
        return
    prompt_sec = set_voice(req["refAudio"], req["refText"], req["language"])
    reply({"ok": True, "event": "voice_set", "promptSec": prompt_sec})


def handle_generate(req: dict) -> None:
    if model is None or prompt is None or language is None:
        reply({"ok": False, "error": "Worker not initialized"})
        return
    seed = int(req["seed"])
    text = req["text"]
    out_wav = req["outWav"]
    req_id = req["id"]
    torch.manual_seed(seed)
    t0 = time.time()
    wav, sr = model.generate_voice_clone(text=text, language=language, voice_clone_prompt=prompt)
    sf.write(out_wav, wav[0].astype("float32"), sr)
    duration = round(len(wav[0]) / sr, 3)
    reply(
        {
            "ok": True,
            "event": "generated",
            "id": req_id,
            "outWav": out_wav,
            "durationSec": duration,
            "genSec": round(time.time() - t0, 2),
            "sampleRate": sr,
        }
    )


def main() -> None:
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            req = json.loads(line)
        except json.JSONDecodeError as e:
            reply({"ok": False, "error": f"Invalid JSON: {e}"})
            continue
        cmd = req.get("cmd")
        if cmd == "init":
            try:
                handle_init(req)
            except Exception as e:  # noqa: BLE001
                reply({"ok": False, "error": str(e)})
        elif cmd == "set_voice":
            try:
                handle_set_voice(req)
            except Exception as e:  # noqa: BLE001
                reply({"ok": False, "error": str(e)})
        elif cmd == "generate":
            try:
                handle_generate(req)
            except Exception as e:  # noqa: BLE001
                reply({"ok": False, "error": str(e), "id": req.get("id")})
        elif cmd == "shutdown":
            reply({"ok": True, "event": "shutdown"})
            break
        else:
            reply({"ok": False, "error": f"Unknown cmd: {cmd}"})


if __name__ == "__main__":
    main()