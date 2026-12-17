---
title:
  - Image Compression Tool
  - ابزار فشرده‌سازی تصویر
description:
  - Convert images to WebP locally, adjust quality and check file size in the browser, or run the separate Python encoder from the command line.
  - تصویر را روی دستگاه خود به WebP تبدیل کنید، کیفیت و حجم خروجی را در مرورگر بررسی کنید یا رمزگذار مستقل پایتون را از خط فرمان اجرا کنید.
categories:
  - Python Development
  - Web Development
  - Software Engineering
technologies:
  - Python
  - Pillow
  - JavaScript
  - Canvas API
  - WebP
problem:
  - Large originals can exceed the dimensions needed on a page. A blanket compression setting can also degrade fine details or produce a file larger than an already optimized source.
  - ابعاد عکس اصلی ممکن است بسیار بیشتر از نیاز صفحه باشد. تنظیم یکسان برای همهٔ تصاویر هم می‌تواند جزئیات ظریف را از بین ببرد یا فایلی بزرگ‌تر از نسخهٔ ازپیش‌بهینه‌شده بسازد.
solution:
  - The browser generates a downloadable WebP as the quality setting changes. The Python command takes a source, destination and quality value, corrects orientation and refuses to overwrite an existing output.
  - مرورگر با تغییر کیفیت، فایل WebP قابل دریافت تولید می‌کند. فرمان پایتون مسیر مبدأ، مقصد و کیفیت را می‌گیرد، جهت تصویر را اصلاح می‌کند و اجازهٔ بازنویسی خروجی موجود را نمی‌دهد.
architecture:
  - JavaScript manages file selection and download links. The Canvas API resizes decoded pixels and encodes a WebP blob. In the command-line version, Python handles file limits and safe output creation, while Pillow applies EXIF orientation, resamples the image and writes WebP with transparency support.
  - جاوااسکریپت انتخاب فایل و پیوند دریافت را مدیریت می‌کند. Canvas API اندازهٔ تصویر را تغییر می‌دهد و دادهٔ باینری WebP می‌سازد. در نسخهٔ خط فرمان، پایتون محدودیت فایل و ایجاد خروجی جدید را کنترل می‌کند و Pillow جهت ثبت‌شده در EXIF را اعمال می‌کند، تصویر را تغییر اندازه می‌دهد و WebP را با پشتیبانی از شفافیت می‌نویسد.
challenges:
  - Rapid slider changes can finish encoding out of order. The browser discards superseded results and releases old download URLs. A separate Python test checked alpha preservation, an unchanged source file and rejection of an existing destination.
  - هنگام تغییر سریع لغزنده، ممکن است رمزگذاری قبلی دیرتر تمام شود. مرورگر نتیجه‌های قدیمی را کنار می‌گذارد و نشانی‌های موقت قبلی را آزاد می‌کند. آزمون جداگانهٔ پایتون حفظ شفافیت، دست‌نخوردن مبدأ و رد مقصد موجود را بررسی کرد.
results:
  - With an 1800 × 900 PNG and the quality control set to 64%, the browser produced a WebP that decoded at 1600 × 800. The aspect ratio was preserved.
  - در آزمون مرورگر، ورودی PNG با ابعاد ۱۸۰۰ در ۹۰۰ و کیفیت انتخابی ۶۴ درصد به WebP تبدیل شد. تصویر خروجی با ابعاد ۱۶۰۰ در ۸۰۰ و با حفظ نسبت اصلی بازخوانی شد.
projectType: demo
status: development
featured: false
order: 200
gallery: []
cover:
  src: /media/image-compression.webp
  alt:
    - Locally drawn hills with WebP quality and output size controls
    - تصویر تپه‌های ترسیمی با تنظیم کیفیت و اندازهٔ خروجی WebP
  caption:
    - Local demo screenshot · sample data
    - تصویر اجرای محلی با دادهٔ نمونه
seo:
  title:
    - Image Compression Tool
    - ابزار فشرده‌سازی تصویر
  description:
    - Convert images to WebP locally, adjust quality and check file size in the browser, or run the separate Python encoder from the command line.
    - تصویر را روی دستگاه خود به WebP تبدیل کنید، کیفیت و حجم خروجی را در مرورگر بررسی کنید یا رمزگذار مستقل پایتون را از خط فرمان اجرا کنید.
uid: d871a9b7-f31e-46db-bc7b-aeba62c8536f
published: true
---
## Preparing an image for a product page

An editor can select a JPEG, PNG or WebP, adjust the quality setting and check the output dimensions and byte count before saving. Both versions limit the longest side to 1,600 pixels, preserve the aspect ratio and avoid enlarging smaller images.

For merchants, content editors and web teams, the practical advantage is being able to prepare assets without sending source photos to a conversion service. The output size is visible so the editor can decide whether the conversion is worth keeping.
