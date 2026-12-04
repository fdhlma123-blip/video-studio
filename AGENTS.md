# تعليمات الوكيل (Codex)
- المشروع: استوديو فيديو عربي مجاني بلا مفاتيح API.
- لإنشاء فيديو جديد عدّل `content/video.json` فقط (title, lang, voice, scenes[text, icon, colors]).
- الأيقونات من lucide-react (مثل Rocket, Shield, Hammer, Wrench).
- الأصوات: ar-SA-HamedNeural, ar-EG-SalmaNeural, en-US-GuyNeural.
- للترجمة: انسخ الملف بلغة أخرى وغيّر lang و voice، ثم شغّل الـ Workflow بتحديد الملف.
- الحركات والتصميم في `src/Main.tsx`، والصوت في `scripts/tts.py`.
- لا تضف أي خدمة تتطلب مفتاح API.
