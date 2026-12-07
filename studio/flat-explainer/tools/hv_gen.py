"""Generate per-scene VO with HUMAIN SDK. Key only from env; never printed."""
import asyncio, json, os, sys, uuid, wave
from humain_voice import tts
W = sys.argv[1]; only = set(int(x) for x in sys.argv[2:]) if len(sys.argv) > 2 else None
S = json.load(open(os.path.join(W, "script.json")))
MODEL = tts.TtsModel.Nebula; RATE = tts.get_sample_rate(MODEL)
def pick(voices):
    c = [v for v in voices if (v.get("profile") or {}).get("speaker", {}).get("dialect") == "ars"
         and v["profile"]["speaker"].get("gender") == "male"]
    c.sort(key=lambda v: (v["label"] != "mul_abdullah", v["label"]))  # الحساب يستخدم عبدالله؛ الاختيار بالـ profile
    return c[0]
async def main():
    async with tts.TTSClient() as cl:
        voices = await cl.list_voices(timeout_seconds=10.0)
        v = pick(voices); styles = v["profile"].get("styles") or []
        tag = S["voice_style_tag"] + " " if "conversational" in styles else ""
        info = {"label": v["label"], "dialect": v["profile"]["speaker"]["dialect"], "gender": v["profile"]["speaker"]["gender"],
                "model": MODEL.value, "sample_rate": RATE, "style_tag": tag.strip() or None, "voice_id": v["id"]}
        json.dump(info, open(os.path.join(W, "vo", "voice_info.json"), "w"), ensure_ascii=False, indent=1)
        for s in S["scenes"]:
            if only and s["n"] not in only: continue
            text = tag + " ".join(p[1] for p in s["pairs"])
            last = None
            for attempt in range(4):
                try:
                    pcm = await cl.synthesize(text, v["id"], model=MODEL, request_id=uuid.uuid4(), timeout_seconds=30.0)
                    break
                except Exception as e:
                    last = e; msg = str(e)
                    wait = 5 * (attempt + 1)
                    print(f"scene {s['n']} attempt {attempt+1}: {type(e).__name__}: {msg[:160]}", file=sys.stderr)
                    await asyncio.sleep(wait)
            else:
                raise SystemExit(f"HUMAIN failed for scene {s['n']}: {last}")
            with wave.open(os.path.join(W, "vo", "raw", f"scene_{s['n']:02d}.wav"), "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(pcm)
            print(f"scene {s['n']}: {len(pcm)/2/RATE:.2f}s  «{text}»")
asyncio.run(main())
