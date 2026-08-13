# تأجيري — Android Offline

هذه نسخة Android محلية مبنية من ملفات الـDeploy التي قدمها صاحب التطبيق.

## ما تم تغييره
- إزالة إعدادات Netlify من حزمة التطبيق.
- إزالة تشغيل Vercel Analytics الخارجي.
- تعديل Service Worker ليعمل Cache-first وبدون شبكة.
- تضمين ملفات Next.js والواجهة داخل APK كـassets.
- تشغيل الواجهة على `tajeeri.local` داخل WebView محلي، مع منع الطلبات الخارجية.
- إبقاء بيانات التطبيق في `localStorage` على الجهاز (`tajeeri.db.v1`).
- لا يوجد INTERNET permission في AndroidManifest.

## بناء APK
يمكن بناء APK من GitHub Actions عبر الملف:
`.github/workflows/build-apk.yml`

بعد رفع مجلد `android` كمشروع GitHub وتشغيل Action، سيظهر APK كـArtifact باسم `Tajeeri-Offline-debug-apk`.
