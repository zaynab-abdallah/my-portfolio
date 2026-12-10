# تعليمات النشر على GitHub Pages

يُنشر الموقع تلقائيًا عبر GitHub Actions باستخدام الملف `.github/workflows/deploy.yml`.

## كيف يعمل النشر

- **متى يعمل**: عند كل `push` إلى الفرع `main`، أو يدويًا من تبويب "Actions" عبر زر "Run workflow". الفروع الأخرى لا تُنشر.
- **مرحلة البناء (build)**:
  1. جلب الكود من المستودع.
  2. تثبيت Node.js بالإصدار المحدد في `.nvmrc` (حاليًا Node 24)، مع تخزين مؤقت لحزم npm.
  3. تثبيت الحزم بالأمر `npm ci` من `package-lock.json` تمامًا.
  4. البناء بالأمر `npm run build` مع ضبط `VITE_BASE_PATH` على `/<اسم المستودع>/`.
  5. رفع مجلد `dist` كـ artifact لـ GitHub Pages.
- **مرحلة النشر (deploy)**: تنشر الـ artifact في بيئة `github-pages`، ويظهر رابط الموقع في صفحة الـ workflow.
- **نشر واحد في كل مرة**: إذا بدأ نشر جديد أثناء نشر آخر، ينتظر حتى ينتهي الأول (لا يتم إلغاؤه).

## الإعداد لأول مرة

1. **تفعيل GitHub Pages**:
   - اذهب إلى إعدادات المستودع (Repository Settings)
   - اختر "Pages" من القائمة الجانبية
   - في "Source"، اختر "GitHub Actions"

2. **رفع الكود إلى `main`**:
   ```bash
   git push origin main
   ```

3. **التحقق من النشر**:
   - اذهب إلى تبويب "Actions" في المستودع
   - انتظر حتى يكتمل workflow النشر
   - افتح الرابط الظاهر في الـ workflow أو في إعدادات Pages

## Base Path

- **موقع مشروع** (`username.github.io/repo-name`): لا يلزم أي تغيير؛ الـ workflow يضبط `VITE_BASE_PATH` تلقائيًا على `/${{ github.event.repository.name }}/`.
- **موقع رئيسي** (مستودع اسمه `username.github.io`): غيّر قيمة `VITE_BASE_PATH` في `.github/workflows/deploy.yml` إلى `/`.
- يقرأ `vite.config.ts` القيمة من متغير البيئة `VITE_BASE_PATH` وقت البناء، ويقرأها `App.tsx` لمسار الـ router. لذلك يجب تمريرها كمتغير بيئة عند تشغيل البناء؛ وضعها في ملف `.env` وحده لا يكفي، لأنه يغيّر مسار الـ router دون مسارات ملفات JS وCSS، فتظهر صفحة بيضاء.

## التشغيل والاختبار محليًا

1. **المتطلبات**: Node.js 24 (كما في `.nvmrc`) و npm.
   - مع nvm (macOS/Linux): `nvm use` يقرأ `.nvmrc` تلقائيًا.
   - مع nvm-windows: `nvm install 24` ثم `nvm use 24`.

2. **التثبيت والتشغيل للتطوير**:
   ```bash
   npm ci
   npm run dev
   ```

3. **اختبار نسخة الإنتاج بنفس Base Path المستخدم في النشر** (استبدل `my-portfolio` باسم المستودع):
   - Bash (macOS/Linux):
     ```bash
     VITE_BASE_PATH=/my-portfolio/ npm run build
     VITE_BASE_PATH=/my-portfolio/ npm run preview
     ```
   - Git Bash على Windows: أضف `MSYS_NO_PATHCONV=1` قبل الأمرين، وإلا يحوّل Git Bash القيمة `/my-portfolio/` إلى مسار Windows.
   - PowerShell:
     ```powershell
     $env:VITE_BASE_PATH = "/my-portfolio/"
     npm run build
     npm run preview
     ```
   - ثم افتح `http://localhost:4173/my-portfolio/`

## ملاحظات مهمة

- **npm فقط**: `package-lock.json` هو ملف القفل الوحيد. عند تغيير الحزم استخدم `npm install` وارفع `package-lock.json` المحدّث مع التغيير، لأن `npm ci` في الـ workflow يفشل إذا لم يتطابق مع `package.json`.
- **إصدار Node**: لتغييره عدّل `.nvmrc` فقط؛ الـ workflow يقرأ الإصدار منه.
- **404.html**: يعرضه GitHub Pages لأي مسار غير موجود، ويعيد توجيه الزائر إلى الصفحة الرئيسية للموقع (توجيه SPA). حاليًا يعرض الموقع الصفحة الرئيسية لهذه الروابط.
- **مجلد `public`**: يُنسخ كما هو إلى `dist`؛ تأكد من أن الأيقونات وملف `404.html` موجودة فيه.

## استكشاف الأخطاء

إذا كانت الصفحة لا تزال بيضاء:

1. **افتح Developer Console** (F12) وتحقق من الأخطاء
2. **تحقق من Base Path**: تأكد من أن `VITE_BASE_PATH` صحيح
3. **تحقق من الملفات**: تأكد من أن جميع الملفات في `dist` موجودة بعد البناء
4. **تحقق من Network Tab**: تأكد من أن جميع الموارد (JS, CSS, images) يتم تحميلها بشكل صحيح

إذا فشل الـ workflow أو لم يعمل:

- **لم يبدأ النشر**: تأكد من أن الرفع كان إلى الفرع `main`.
- **فشل `npm ci`**: شغّل `npm install` محليًا وارفع `package-lock.json` المحدّث.
- **رُفض النشر في مرحلة deploy**: تحقق من Settings > Environments > `github-pages`، وأن الفرع `main` مسموح له بالنشر.

## الدعم

إذا استمرت المشكلة، تحقق من:
- Console errors في المتصفح
- Network tab في Developer Tools
- GitHub Actions logs في تبويب Actions
