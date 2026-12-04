import json, sys

cat = json.load(open("catalog.json", encoding="utf-8"))
cfg = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "content/video.json", encoding="utf-8"))
err = []
bad = err.append

for k in ("title", "lang", "voice", "scenes"):
    if k not in cfg:
        bad(f"مفتاح ناقص: {k}")
sc = cfg.get("scenes", [])
if not 3 <= len(sc) <= 12:
    bad("عدد المشاهد يجب أن يكون بين 3 و12")
if cfg.get("format", "vertical") not in cat["formats"]:
    bad("format غير معروف")

DEF = {"transition": "fade", "layout": "center", "bg": "gradient"}
prev = None
for i, s in enumerate(sc, 1):
    p = f"مشهد {i}: "
    n = (s.get("narration") or "").split()
    if not n:
        bad(p + "narration مفقود")
    if len(n) > 25:
        bad(p + "narration أطول من 25 كلمة")
    for key, lst in (("layout", "layouts"), ("bg", "backgrounds"), ("camera", "camera"), ("transition", "transitions")):
        if key in s and s[key] not in cat[lst]:
            bad(f"{p}{key} غير معروف: {s[key]}")
    els = s.get("elements", [])
    if not 4 <= len(els) <= 9:
        bad(p + "عدد العناصر يجب أن يكون بين 4 و9")
    types = {e.get("type") for e in els}
    if "heading" not in types:
        bad(p + "يلزم heading")
    if "shape" not in types:
        bad(p + "يلزم shape زخرفي")
    if not ({"icon", "illustration", "emoji", "image"} & types):
        bad(p + "يلزم icon أو illustration")
    if not any(e.get("loop") for e in els):
        bad(p + "يلزم عنصر واحد على الأقل بحركة مستمرة loop")
    if len({e.get("enter", "fadeUp") for e in els}) < 3:
        bad(p + "استخدم 3 أنواع enter مختلفة على الأقل")
    if len({e.get("delay", 0) for e in els}) < 3:
        bad(p + "وزّع delay على 3 قيم مختلفة على الأقل")
    for j, e in enumerate(els, 1):
        q = f"{p}عنصر {j}: "
        t = e.get("type")
        if t not in cat["elements"]:
            bad(q + f"type غير معروف: {t}")
            continue
        if e.get("enter") and e["enter"] not in cat["enter"]:
            bad(q + f"enter غير معروف: {e['enter']}")
        if e.get("loop") and e["loop"] not in cat["loop"]:
            bad(q + f"loop غير معروف: {e['loop']}")
        if e.get("fx") and e["fx"] not in cat["text_fx"]:
            bad(q + f"fx غير معروف: {e['fx']}")
        if e.get("delay", 0) > 8:
            bad(q + "delay أكبر من 8 ثوانٍ")
        if t == "shape":
            if e.get("shape") not in cat["shapes"]:
                bad(q + f"shape غير معروف: {e.get('shape')}")
            if e.get("x") is None or e.get("y") is None:
                bad(q + "shape يحتاج x و y")
        if t == "illustration" and e.get("name") not in cat["illustrations"]:
            bad(q + f"illustration غير معروف: {e.get('name')}")
        if t == "icon":
            nm = e.get("name", "")
            if ":" in nm and nm.split(":")[0] not in cat["icon_prefixes"]:
                bad(q + f"بادئة أيقونة غير معروفة: {nm}")
        if t == "list" and not 2 <= len(e.get("items", [])) <= 5:
            bad(q + "list يحتاج 2 إلى 5 عناصر")
        if t == "stat" and "to" not in e:
            bad(q + "stat يحتاج to")
    cur = {k: s.get(k, DEF[k]) for k in DEF}
    if prev and i > 2:
        for k in DEF:
            if cur[k] == prev[k]:
                bad(f"{p}{k} مكرر من المشهد السابق")
    elif prev:
        for k in ("layout", "bg"):
            if cur[k] == prev[k]:
                bad(f"{p}{k} مكرر من المشهد السابق")
    prev = cur

if len(sc) >= 5 and len({s.get("transition", "fade") for s in sc[1:]}) < 3:
    bad("استخدم 3 انتقالات مختلفة على الأقل في الفيديو")

if err:
    print("\n".join("✗ " + e for e in err))
    sys.exit(1)
print("OK: المحتوى مطابق للقواعد")
