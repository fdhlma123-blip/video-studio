# تعليمات الوكيل (Codex)

مشروع استوديو فيديو عربي مجاني بلا أي مفاتيح API. مهمتك: كتابة محتوى الفيديو فقط.

## ما تعدّله
- عدّل ملفات `content/` فقط: `video.json` (الفيديو) و`theme.json` (الألوان والخط).
- لا تعدّل `src/` أو `scripts/` أو `.github/` أو `catalog.json` إلا إذا طُلب منك صراحة.
- بعد الكتابة نفّذ: `python3 scripts/validate.py content/video.json` وأصلح كل خطأ حتى يظهر OK.
- لا تشغّل الرسم ولا توليد الصوت (يتم على GitHub Actions).

## بنية الفيديو
{ title, lang, voice, format(vertical|horizontal|square), scenes[] }
المشهد: { narration, bg, layout, camera, transition, colors[2], elements[] }
- `narration` هو الكلام المنطوق (حتى 25 كلمة). نص الشاشة منفصل وأقصر منه (حتى 6 كلمات للعنوان).
- `transition` = طريقة دخول هذا المشهد (يُتجاهل في المشهد الأول).
- التسلسل: مشهد 1 خطّاف يشدّ الانتباه، المشاهد الوسطى فكرة واحدة لكل مشهد، المشهد الأخير دعوة لإجراء.
- من 4 إلى 8 مشاهد لفيديو قصير.

## الكتالوج (المصدر الوحيد: catalog.json — لا تخترع أسماء)
- enter: fadeUp fadeDown slideInLeft slideInRight zoomIn zoomOut pop rotateIn flipIn blurIn dropIn none
- loop: float bounce pulse spin wiggle glow
- transitions: fade slideLeft slideUp slideDown wipe flip clock iris
- bg: gradient dots grid waves particles rays
- layout: center top bottom grid
- camera: none zoomIn zoomOut panLeft panRight
- shape: circle ring rect diamond triangle star hexagon pie ellipse
- illustration: phone laptop bar_chart line_chart building gear rocket bulb truck target person shield cart tools check pipe
- fx للنص: none words typewriter
- عناصر: heading text icon emoji shape illustration list stat badge divider progress image

حقول العناصر: text, name, size, color ("text"|"accent"|hex), fill, stroke, opacity, x و y (نسبة مئوية: يجعله عنصراً حراً مطلق الموضع), delay (ثوانٍ), until (ثوانٍ: يختفي بعدها), enter, loop, fx.
- list: items (2 إلى 5) و stagger. stat: to, prefix, suffix, label. progress: value (0-100), label. divider: width.
- icon: name مثل `lucide:Hammer` أو `fa:FaHammer` أو `md:MdBuild` أو `tb:TbTool`. emoji: name هو الحرف نفسه (🔨).
- أيقونات lucide مضمونة: Hammer Wrench Rocket Shield Truck Lightbulb Smartphone Laptop Users Heart Star Clock Check Zap Globe Camera Phone Mail MapPin Settings Package ShoppingCart Home Building2 Droplets Flame Lock Key Gift Sparkles Target Trophy TrendingUp Play Mic Video Book Cpu Wifi GitBranch.
- أي اسم أيقونة غير موجود يتحول تلقائياً إلى Sparkles، فالتزم بالأسماء المعروفة.
- صور جاهزة: ضعها في `public/assets/` واستخدمها `{"type":"image","src":"assets/اسم.png"}` فقط إذا كانت موجودة فعلاً.

## قواعد الحركة (يفرضها validate.py)
1. كل مشهد من 4 إلى 9 عناصر، ولا تظهر كلها دفعة واحدة: وزّع `delay` على 3 قيم مختلفة على الأقل بفارق 0.2 إلى 0.5 ثانية، وأقصاه 8 ثوانٍ.
2. استخدم 3 أنواع `enter` مختلفة على الأقل في المشهد الواحد.
3. عنصر واحد على الأقل في كل مشهد بحركة مستمرة `loop`.
4. كل مشهد فيه `heading` وعنصر زخرفي `shape` (بـ x و y وشفافية 0.15 إلى 0.4) وأيقونة أو رسم توضيحي.
5. لا تكرر `transition` أو `layout` أو `bg` في مشهدين متتاليين، وغيّر `camera` بين المشاهد.
6. إذا زاد الفيديو عن 5 مشاهد فاستخدم 3 انتقالات مختلفة على الأقل.
7. استخدم `until` للعناصر المؤقتة حتى يظهر شيء ويختفي ويحل مكانه غيره.

## اختيار العناصر حسب الموضوع
- أرقام ونسب: `stat` و`progress`. خطوات: `list`. نمو ومبيعات: `bar_chart` أو `line_chart`.
- أمان وثقة: `shield`. أدوات وبناء: `tools` و`building` و`pipe`. توصيل: `truck`. تسوق: `cart`. تقنية: `phone` و`laptop` و`gear`. إطلاق وبداية: `rocket`. فكرة: `bulb`. هدف: `target`. نجاح: `check`.
- المواضيع المرحة: أكثر من `emoji` و`pop` و`bounce`. المواضيع الرسمية: `fade` و`slideUp` و`clock` وخلفيات `gradient` و`grid`.
- ألوان المشاهد من نفس عائلة `theme.json` مع تدرجات مختلفة، والنص الأبيض على خلفيات داكنة، والتمييز بلون `accent`.

## اللغات والترجمة
- العربية افتراضياً بصوت `ar-SA-HamedNeural` (أو `ar-EG-SalmaNeural`). الإنجليزية `en-US-GuyNeural`.
- للترجمة: انسخ الملف إلى `content/video-en.json` وغيّر `lang` و`voice` و`narration` والنصوص.

## ممنوع
- أي خدمة أو حزمة تتطلب مفتاح API أو دفعاً، وأي رابط صورة أو خط من الإنترنت.
