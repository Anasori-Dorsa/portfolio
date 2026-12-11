# Dorsa Anasori — Portfolio

سایت استاتیک پورتفولیوی شخصی، دوزبانه (انگلیسی/فارسی)، بدون نیاز به هیچ فریم‌ورک یا سروری.

## ساختار پوشه‌ها

```
index.html              → تمام محتوای سایت (فارسی و انگلیسی در یک فایل)
assets/css/style.css    → استایل‌ها (رنگ‌ها، فونت‌ها، چیدمان، انیمیشن مدار)
assets/js/main.js       → اسکرول ریویل، سوییچ زبان، سوییچ دارک/لایت
assets/fonts/           → فونت‌های Manrope، Cormorant Garamond و Vazirmatn (داخل همین ریپو، بدون نیاز به گوگل‌فونت — چون گوگل‌فونت در ایران گاهی لود نمی‌شود)
assets/images/
  logo-navy.png          → نسخه سرمه‌ای لوگو (برای تم روشن)
  logo-gold.png          → نسخه طلایی لوگو (برای تم تاریک)
  projects/              → عکس کارت پروژه‌ها
  certificates/          → عکس لوح‌های تقدیر
```

## آپلود روی گیت‌هاب پیجز (رایگان)

1. یک ریپوی جدید در گیت‌هاب بسازید، مثلاً `dorsa-portfolio`.
2. تمام فایل‌های این پوشه را در ریشه همان ریپو آپلود کنید (یا `git push` کنید).
3. در تنظیمات ریپو بروید به Settings → Pages.
4. زیر «Build and deployment» گزینه Source را روی **Deploy from a branch** بگذارید، شاخه `main` و پوشه `/ (root)` را انتخاب کنید و Save بزنید.
5. بعد از چند دقیقه سایت روی آدرسی شبیه `https://<username>.github.io/dorsa-portfolio/` بالا می‌آید.

## چطور یک عکس/آیکون جدید اضافه کنم؟

1. فایل عکس را داخل `assets/images/projects/` بگذارید (اسم ساده انگلیسی، بدون فاصله — مثلاً `vocab-reminder.png`).
2. در `index.html` کارت مربوطه را پیدا کنید؛ داخل `<div class="project-media">` تگ `<img src="...">` را اضافه/جایگزین کنید:
   ```html
   <div class="project-media">
     <img src="assets/images/projects/vocab-reminder.png" alt="توضیح کوتاه عکس">
   </div>
   ```
   (اگر کارت فعلاً `class="project-media empty"` دارد، کلمه `empty` را حذف کنید و محتوای داخلش را با تگ `img` بالا جایگزین کنید.)

## چطور یک کارت پروژه جدید اضافه کنم؟

یکی از بلوک‌های `<article class="project-card reveal"> ... </article>` موجود در بخش Projects را کپی کنید، داخل همون `<div class="projects-grid">` پیست کنید، و این‌ها را عوض کنید:
- شماره و دسته‌بندی (`project-index`)
- عنوان (`h3`)
- توضیح کوتاه فارسی و انگلیسی (دو خط `<p data-lang-block="en">` و `<p data-lang-block="fa">`)
- تگ‌های تکنولوژی (`tag`)
- لینک (`project-link`) یا حذفش اگر پروژه لینک ندارد

## چطور یک مهارت جدید اضافه کنم؟

در بخش Skills، داخل گروه مربوطه (`<ul>...</ul>`) یک `<li>` جدید اضافه کنید.

## زبان و متن دوزبانه

هر متنی که باید در دو زبان نمایش داده شود با دو تگ کنار هم نوشته می‌شود:
```html
<span data-lang-block="en">English text</span>
<span data-lang-block="fa">متن فارسی</span>
```
فقط یکی از این دو بسته به زبان انتخابی کاربر نمایش داده می‌شود؛ جابه‌جایی با دکمه فارسی/EN بالای سایت انجام می‌شود.
