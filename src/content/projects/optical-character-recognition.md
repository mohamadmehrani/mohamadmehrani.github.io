---
title:
  - Optical Character Recognition (OCR)
  - بازشناسی نوری نویسه‌ها
description:
  - A scan-to-text workflow design that keeps each recognized word tied to its position on the page for visual verification.
  - طرح تبدیل اسکن به متن که برای بازبینی بصری، جایگاه هر واژهٔ تشخیص‌داده‌شده را در صفحه حفظ می‌کند.
categories:
  - Computer Vision
  - Automation
  - Python Development
technologies:
  - Python
  - OpenCV
  - Tesseract
problem:
  - Plain OCR output discards spatial context. A one-character error in a reference number can make an otherwise readable document difficult to retrieve.
  - خروجی صرفاً متنی جایگاه واژه‌ها را از دست می‌دهد. اشتباه در یک نویسهٔ شمارهٔ مرجع می‌تواند بازیابی سندی را که بقیهٔ آن خواناست دشوار کند.
solution:
  - The workflow would correct page tilt, compare grayscale and thresholded versions and flag uncertain tokens. Each exported word would include its text, page ID and coordinates in the original image.
  - فرایند، کجی صفحه را اصلاح و نسخه‌های خاکستری و آستانه‌گذاری‌شده را مقایسه می‌کند و واژه‌های نامطمئن را مشخص می‌سازد. برای هر واژه متن، شناسهٔ صفحه و مختصات در تصویر اصلی ثبت می‌شود.
architecture:
  - OpenCV would prepare the scan and track geometric transformations. Tesseract would produce word boxes and confidence scores. Python would map those boxes back to the source and assemble the records for correction.
  - OpenCV اسکن را آماده و تبدیل‌های هندسی را ثبت می‌کند. Tesseract کادر واژه‌ها و امتیاز اطمینان را می‌دهد. پایتون کادرها را به مختصات منبع بازمی‌گرداند و رکوردهای لازم برای اصلاح را آماده می‌کند.
challenges:
  - Confidence is a review signal, not proof of correctness. Evaluation would compare output with manually checked lines, testing digit substitutions and reading order separately on pages mixing Persian and Latin text.
  - امتیاز اطمینان نشانه‌ای برای اولویت بازبینی است و درستی متن را ثابت نمی‌کند. در ارزیابی، خروجی با رونویسی تأییدشدهٔ دستی مقایسه می‌شود و جایگزینی ارقام و ترتیب خواندن در صفحات ترکیبی فارسی و لاتین جداگانه بررسی می‌شوند.
projectType: concept
status: planned
featured: false
order: 180
gallery: []
cover:
  src: /media/optical-character-recognition.webp
  alt:
    - Scan line and three character boxes for A12
    - خط اسکن و سه کادر نویسه برای A12
  caption:
    - Concept illustration, not an application screenshot
    - طرح شماتیک، نه تصویر نرم‌افزار اجراشده
seo:
  title:
    - Optical Character Recognition (OCR)
    - بازشناسی نوری نویسه‌ها
  description:
    - A scan-to-text workflow design that keeps each recognized word tied to its position on the page for visual verification.
    - طرح تبدیل اسکن به متن که برای بازبینی بصری، جایگاه هر واژهٔ تشخیص‌داده‌شده را در صفحه حفظ می‌کند.
uid: 5182f755-a4c5-4031-897c-debf909b13b2
published: true
---
## Checking a code against the original scan

An archive clerk needs to verify whether a tilted label reads A12 or A17. The proposed interface would display the recognized code beside a crop from the original scan and retain the page number and bounding box for later review.

Records departments, logistics teams and digitization services could concentrate manual checks on uncertain words and identifiers. A reviewer could locate the relevant line without reopening and searching every page.
