# XForma: خطوات النشر

## ما في هذا المجلد
- `docs/app/` : التطبيق نفسه (ويب)، ويصلح أيضًا كنسخة للآيفون عبر المتصفح.
- `docs/index.html` : صفحة التحميل.
- `.github/workflows/build-apk.yml` : يبني ملف APK تلقائيًا على GitHub.
- `capacitor.config.json` و`package.json` : إعدادات تحويل التطبيق إلى أندرويد.
- `assets/` : أيقونة التطبيق.

## الخطوات (مجانية)
1. أنشئ حسابًا على github.com، ثم مستودعًا (Repository) جديدًا باسم `xforma` (عامًا Public).
2. ارفع محتويات هذا المجلد كلها إلى المستودع، بما فيها المجلد المخفي `.github`.
   (الأسهل: ثبّت GitHub Desktop، أو استخدم أمر git.)
3. افتح `docs/index.html` وغيّر كلمة `USERNAME` في رابط التحميل إلى اسم حسابك على GitHub.
4. في المستودع: Settings ← Pages ← Branch: `main` والمجلد `/docs` ← Save.
   سيصبح الموقع على: `https://اسم-حسابك.github.io/xforma/`
5. افتح تبويب Actions، وشغّل `Build APK` (Run workflow) أو ادفع أي تعديل.
   بعد نحو 5 إلى 10 دقائق يظهر ملف `XForma.apk` في Releases ويعمل زر التحميل.
6. جرّب الملف على موبايل أندرويد.

## ملاحظات مهمة
- هذا APK تجريبي (debug) صالح للتثبيت المباشر. لنشر على Google Play لاحقًا نحتاج توقيعًا (keystore).
- الحسابات والأصدقاء والمحادثات والترتيب **بيانات تجريبية** داخل التطبيق، ولا تُرسل شيئًا. تفعيلها يحتاج ربط Firebase.
- بيانات المستخدم (التمارين والقياسات) تُحفظ على جهازه فقط حاليًا.
- لم أجرّب بناء الـ APK بنفسي لأن بيئتي لا تحوي أدوات أندرويد؛ إن فشل البناء أرسل لي نص الخطأ من تبويب Actions.

## ربط Firebase (بعد أن يعمل الـ APK)
1. ألصق قيم `firebaseConfig` في `docs/app/firebase-config.js`.
2. في Firebase ← Firestore ← Rules: الصق محتوى `firestore.rules` ثم Publish.
   (استبدل `ADMIN_UID_HERE` بمعرّف حسابك بعد أول تسجيل دخول: Authentication ← Users ← User UID.)
3. في Firestore ← Indexes: أضف الفهرس الموجود في `firestore.indexes.json` (حقول: showBoard تصاعدي، points تنازلي).
4. Authentication ← Settings ← Authorized domains: أضف `اسم-حسابك.github.io`.
5. ارفع التغييرات إلى GitHub.

الحالة الآن: تسجيل الحساب بالبريد وكلمة المرور، استرجاع كلمة المرور، ومزامنة بيانات التمارين تعمل عند ربط Firebase.
الأصدقاء والمحادثات والمجموعات والترتيب جاهزة في `cloud.js` والقواعد، وبقي ربط شاشاتها بها.
تسجيل الدخول بجوجل داخل الـ APK يحتاج إضافة (plugin) وبصمة SHA-1، وهو في مرحلة لاحقة.
