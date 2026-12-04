import asyncio, json, os, subprocess, sys
import edge_tts

FPS, T = 30, 15
SIZES = {"vertical": (1080, 1920), "horizontal": (1920, 1080), "square": (1080, 1080)}
for d in ("public/audio", "build", "out"):
    os.makedirs(d, exist_ok=True)

cfg = json.load(open(sys.argv[1], encoding="utf-8"))
theme = {"font": "Cairo", "colors": ["#0f172a", "#1d4ed8"], "text": "#ffffff", "accent": "#fbbf24"}
if os.path.exists("content/theme.json"):
    theme.update(json.load(open("content/theme.json", encoding="utf-8")))
voice = cfg.get("voice", "ar-SA-HamedNeural")
W, H = SIZES.get(cfg.get("format", "vertical"), SIZES["vertical"])

def srt_time(t):
    h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60
    return f"{h:02}:{m:02}:{int(s):02},{int((s % 1) * 1000):03}"

async def speak(text, f):
    for k in range(4):
        try:
            await edge_tts.Communicate(text, voice, rate=cfg.get("rate", "+0%")).save(f)
            return
        except Exception as e:
            print("retry", k, e)
            await asyncio.sleep(3 * (k + 1))
    raise SystemExit("edge-tts failed")

async def main():
    out, srt, pos = [], [], 0
    for i, s in enumerate(cfg["scenes"]):
        text = s.get("narration") or s.get("text", "")
        f = f"public/audio/s{i}.mp3"
        await speak(text, f)
        d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).decode().strip())
        frames = max(int((d + 0.5) * FPS), 3 * T)
        out.append({**s, "audio": f"audio/s{i}.mp3", "frames": frames})
        a = pos / FPS
        srt.append(f"{i+1}\n{srt_time(a)} --> {srt_time(a+d)}\n{text}\n")
        pos += frames - T
    json.dump({"fps": FPS, "width": W, "height": H, "totalFrames": pos + T, "transition": T,
               "rtl": cfg.get("lang", "ar") in ("ar", "he", "fa", "ur"), "title": cfg.get("title", ""),
               "theme": theme, "scenes": out},
              open("build/timeline.json", "w", encoding="utf-8"), ensure_ascii=False)
    open("build/subtitles.srt", "w", encoding="utf-8").write("\n".join(srt))

asyncio.run(main())
