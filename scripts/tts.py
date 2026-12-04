import asyncio, json, os, subprocess, sys
import edge_tts

FPS = 30
os.makedirs('public/audio', exist_ok=True)
os.makedirs('build', exist_ok=True)
os.makedirs('out', exist_ok=True)
cfg = json.load(open(sys.argv[1], encoding="utf-8"))
voice = cfg.get("voice", "ar-SA-HamedNeural")

def srt_time(t):
    h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60
    return f"{h:02}:{m:02}:{int(s):02},{int((s % 1) * 1000):03}"

async def main():
    scenes, srt, start = [], [], 0.0
    for i, s in enumerate(cfg["scenes"]):
        f = f"public/audio/s{i}.mp3"
        await edge_tts.Communicate(s["text"], voice).save(f)
        d = float(subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration",
             "-of", "csv=p=0", f]).decode().strip())
        frames = int((d + 0.5) * FPS)
        scenes.append({**s, "audio": f"audio/s{i}.mp3", "start": int(start * FPS), "frames": frames})
        srt.append(f"{i+1}\n{srt_time(start)} --> {srt_time(start+d)}\n{s['text']}\n")
        start += frames / FPS
    json.dump({"fps": FPS, "width": cfg.get("width", 1080), "height": cfg.get("height", 1920),
               "totalFrames": int(start * FPS), "rtl": cfg.get("lang", "ar") in ("ar", "he", "fa"),
               "title": cfg.get("title", ""), "scenes": scenes},
              open("build/timeline.json", "w", encoding="utf-8"), ensure_ascii=False)
    open("build/subtitles.srt", "w", encoding="utf-8").write("\n".join(srt))

asyncio.run(main())
