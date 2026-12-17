---
title:
  - Image Classification System
  - سامانه طبقه‌بندی تصویر
description:
  - How closely does a material sample match the catalog? This design would compare color and texture and show the nearest reference images.
  - نمونهٔ یک سطح چقدر به تصاویر کاتالوگ شباهت دارد؟ در این طرح، رنگ و بافت مقایسه و نزدیک‌ترین تصاویر مرجع نمایش داده می‌شوند.
categories:
  - Computer Vision
  - Machine Learning
technologies:
  - Python
  - OpenCV
  - scikit-learn
problem:
  - File names rarely capture texture. Two surfaces with similar colors may have different grain, while the same material can look different under a change of lighting.
  - از روی نام فایل معمولاً نمی‌توان بافت سطح را تشخیص داد. دو سطح هم‌رنگ ممکن است رگه‌های متفاوتی داشته باشند و یک جنس واحد زیر نور متفاوت ظاهری دیگر پیدا کند.
solution:
  - The design combines a normalized color histogram with local gradient patterns that describe edges and texture. A nearest-neighbor search would retrieve comparable examples and expose the evidence behind the proposed class.
  - در این طرح، هیستوگرام رنگ استانداردشده را با الگوی تغییرات محلی شدت روشنایی ترکیب می‌کنیم تا لبه‌ها و بافت سطح را توصیف کنیم. جست‌وجوی نزدیک‌ترین همسایه نمونه‌های مشابه و مبنای کلاس پیشنهادی را نشان می‌دهد.
architecture:
  - Python would manage sample IDs and reference labels. OpenCV would convert each crop to a fixed-length feature vector. scikit-learn would scale the features and index the reference vectors for distance-based lookup.
  - پایتون شناسهٔ نمونه‌ها و برچسب‌های مرجع را مدیریت می‌کند. OpenCV هر برش را به برداری با طول ثابت تبدیل می‌کند. scikit-learn مقیاس ویژگی‌ها را تنظیم و بردارهای مرجع را برای جست‌وجو بر اساس فاصله نمایه‌سازی می‌کند.
challenges:
  - The nearest reference is not necessarily a good match. A separate validation set would help select the rejection threshold and compare color-only results with combined texture features under different lighting conditions.
  - نزدیک‌ترین تصویر لزوماً تطبیق مناسبی نیست. مجموعهٔ اعتبارسنجی جداگانه برای تعیین آستانهٔ رد و مقایسهٔ روش صرفاً رنگی با روش ترکیبی رنگ و بافت در نورهای مختلف به کار می‌رود.
projectType: concept
status: planned
featured: false
order: 160
gallery: []
cover:
  src: /media/image-classification-system.webp
  alt:
    - A patterned surface mapped to a feature histogram
    - تبدیل سطح طرح‌دار به هیستوگرام ویژگی‌ها
  caption:
    - Concept illustration, not an application screenshot
    - طرح شماتیک، نه تصویر نرم‌افزار اجراشده
seo:
  title:
    - Image Classification System
    - سامانه طبقه‌بندی تصویر
  description:
    - How closely does a material sample match the catalog? This design would compare color and texture and show the nearest reference images.
    - نمونهٔ یک سطح چقدر به تصاویر کاتالوگ شباهت دارد؟ در این طرح، رنگ و بافت مقایسه و نزدیک‌ترین تصاویر مرجع نمایش داده می‌شوند.
uid: de5b799d-9824-4171-a829-4f1df5e219d1
published: true
---
## What makes two surfaces look alike?

A supplier receives an unlabeled crop of a tile. The proposed tool would show the closest reference patches, their distances and a suggested material class. If none is close enough, the reviewer would see an unknown sample rather than a forced match.

Materials suppliers and catalog editors could review a short list instead of searching an entire swatch library. Seeing the references behind the suggestion would also help staff identify gaps in the collection.
