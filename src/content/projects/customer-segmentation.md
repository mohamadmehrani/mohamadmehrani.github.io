---
title:
  - Customer Segmentation
  - بخش‌بندی مشتریان
description:
  - A proposed study of purchase histories to distinguish recent buyers, repeat customers and inactive accounts.
  - طرحی برای بخش‌بندی مشتریان بر اساس سابقهٔ خرید برای تشخیص خریداران اخیر، مشتریان تکراری و حساب‌های غیرفعال.
categories:
  - Data Science
  - Machine Learning
technologies:
  - Python
  - pandas
  - scikit-learn
problem:
  - Lifetime spend hides the timing and frequency of purchases. It also gives unusually large orders disproportionate influence when customers are grouped by distance.
  - مجموع هزینهٔ مشتری زمان و دفعات خرید را پنهان می‌کند. سفارش‌های بسیار بزرگ هم در روش‌های گروه‌بندی مبتنی بر فاصله می‌توانند بیش از اندازه بر نتیجه اثر بگذارند.
solution:
  - Using synthetic transactions and a fixed reference date, the study would calculate days since the last purchase, order frequency and monetary value. It would compare simple business rules with clusters derived from those three measures.
  - در این مطالعه با تراکنش‌های ساختگی و تاریخ مرجع ثابت، روزهای گذشته از آخرین خرید، دفعات سفارش و ارزش خرید محاسبه می‌شود. گروه‌های حاصل از قواعد سادهٔ کسب‌وکار با خوشه‌های مبتنی بر همین سه شاخص مقایسه می‌شوند.
architecture:
  - Python would coordinate repeatable analysis runs. pandas would aggregate transactions into one row per anonymous customer ID. scikit-learn would scale the features and fit a clustering model so that monetary units alone do not determine similarity.
  - پایتون اجرای تکرارپذیر تحلیل را مدیریت می‌کند. pandas تراکنش‌ها را به یک ردیف به‌ازای هر شناسهٔ ناشناس مشتری تبدیل می‌کند. scikit-learn مقیاس ویژگی‌ها را تنظیم و مدل خوشه‌بندی را برازش می‌کند تا واحد پول به‌تنهایی تعیین‌کنندهٔ شباهت نباشد.
challenges:
  - Before naming groups, the analysis would vary the observation window, resample customers and check the influence of outliers. A group that disappears after a small date change would be a weak basis for recurring outreach.
  - پیش از نام‌گذاری گروه‌ها باید بازهٔ مشاهده تغییر کند، از مشتریان بازنمونه‌گیری شود و اثر داده‌های پرت بررسی شود. گروهی که با تغییر جزئی تاریخ ناپدید می‌شود مبنای مناسبی برای ارتباط مستمر با مشتری نیست.
projectType: concept
status: planned
featured: false
order: 110
gallery: []
cover:
  src: /media/customer-segmentation.webp
  alt:
    - Illustrative scatter plot of three groups of observations
    - نمودار پراکندگی فرضی از سه گروه مشاهده
  caption:
    - Concept illustration, not an application screenshot
    - طرح شماتیک، نه تصویر نرم‌افزار اجراشده
seo:
  title:
    - Customer Segmentation
    - بخش‌بندی مشتریان
  description:
    - A proposed study of purchase histories to distinguish recent buyers, repeat customers and inactive accounts.
    - طرحی برای بخش‌بندی مشتریان بر اساس سابقهٔ خرید برای تشخیص خریداران اخیر، مشتریان تکراری و حساب‌های غیرفعال.
uid: 65a8ee20-b219-40d7-aaa1-a5039ce2d194
published: true
---
## Same spending, different purchase histories

Consider a shopper who placed a single large order last year. Another spent the same amount across several recent purchases. A retailer considering a reactivation campaign would want to distinguish the first history from the second before choosing an audience.

The proposed analysis would give CRM and merchandising teams group profiles, segment sizes and the purchase patterns behind each label. Teams could use those profiles to design a campaign test without assuming that membership predicts a response.
