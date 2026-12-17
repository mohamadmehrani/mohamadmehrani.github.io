---
title:
  - Real-Time Object Detection
  - تشخیص بلادرنگ اشیا
description:
  - A proposed video pipeline for locating objects on a workbench, designed to keep detection boxes aligned with the current frame.
  - طرح پردازش ویدیو برای تعیین محل اشیای روی میز کار با هدف هماهنگ نگه داشتن کادرهای تشخیص با فریم جاری.
categories:
  - Computer Vision
  - Deep Learning
technologies:
  - Python
  - OpenCV
  - ONNX Runtime
problem:
  - When frames arrive faster than a detector can process them, a growing queue adds delay. Measuring model execution alone misses time spent decoding, waiting and drawing the overlay.
  - اگر سرعت ورود فریم‌ها از سرعت پردازش بیشتر باشد، صف طولانی‌تر و تأخیر بیشتر می‌شود. اندازه‌گیری زمان اجرای مدل به‌تنهایی زمان خواندن ویدیو، انتظار و ترسیم کادرها را در نظر نمی‌گیرد.
solution:
  - The preview would keep only the latest frame waiting for processing. Each result would carry its frame ID, timestamp, labels and coordinates so the display could reject an overlay that no longer matches the image.
  - برای حفظ سرعت پاسخ پیش‌نمایش، فقط تازه‌ترین فریم در انتظار نگه داشته می‌شود. هر نتیجه شناسه و زمان فریم، برچسب‌ها و مختصات را همراه دارد تا بخش نمایش کادر ناسازگار با تصویر را کنار بگذارد.
architecture:
  - Python would coordinate decoding, inference and display. OpenCV would read an approved local clip, resize frames with padding and draw the boxes. ONNX Runtime would execute a compatible, separately supplied detector on one worker.
  - پایتون خواندن ویدیو، استنتاج و نمایش را هماهنگ می‌کند. OpenCV کلیپ محلی مجاز را می‌خواند، با افزودن حاشیه اندازهٔ فریم را تغییر می‌دهد و کادرها را رسم می‌کند. ONNX Runtime مدل سازگار تشخیص اشیا را که جداگانه تهیه می‌شود در یک فرایند کاری اجرا می‌کند.
challenges:
  - Skipping frames favors freshness over completeness and can miss brief appearances. Evaluation would measure end-to-end delay and dropped frames, then check that removing padding and reversing the scale restores box coordinates in both portrait and landscape video.
  - کنار گذاشتن فریم‌ها تازگی تصویر را در اولویت قرار می‌دهد و ممکن است حضور کوتاه یک شیء از دست برود. ارزیابی باید تأخیر کل و تعداد فریم‌های حذف‌شده را بسنجد و در ویدیوهای عمودی و افقی بازگشت درست مختصات پس از حذف حاشیه و تبدیل مقیاس را بررسی کند.
projectType: concept
status: planned
featured: false
order: 150
gallery: []
cover:
  src: /media/real-time-object-detection.webp
  alt:
    - Illustrated mug and books marked by bounding boxes
    - طرح لیوان و کتاب‌ها با کادرهای تشخیص
  caption:
    - Concept illustration, not an application screenshot
    - طرح شماتیک، نه تصویر نرم‌افزار اجراشده
seo:
  title:
    - Real-Time Object Detection
    - تشخیص بلادرنگ اشیا
  description:
    - A proposed video pipeline for locating objects on a workbench, designed to keep detection boxes aligned with the current frame.
    - طرح پردازش ویدیو برای تعیین محل اشیای روی میز کار با هدف هماهنگ نگه داشتن کادرهای تشخیص با فریم جاری.
uid: 9daebfec-3758-43ac-a732-f53f2a9621d6
published: true
---
## How old is the frame on screen?

In a recorded packing demonstration, a mug moves while a stack of books stays in place. A useful preview would show the mug’s label and box on the frame that produced the detection. Even an accurate box is misleading if it marks where the mug was several frames ago.

Teams developing workstation aids or reviewing training footage could use this design to evaluate whether a local device can provide timely visual feedback. Real-time performance is a target, not a measured result.
