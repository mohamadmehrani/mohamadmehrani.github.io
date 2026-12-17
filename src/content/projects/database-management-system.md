---
title:
  - Database Management System
  - سامانه مدیریت پایگاه داده
description:
  - This Python and SQLite demo shows how an inventory ledger handles a duplicate dispatch and rejects a withdrawal that exceeds available stock.
  - این نمونهٔ پایتون و SQLite نشان می‌دهد دفتر موجودی چگونه جلوی ثبت تکراری یک خروج و برداشت بیش از موجودی را می‌گیرد.
categories:
  - Backend Development
  - Python Development
  - Software Engineering
technologies:
  - Python
  - SQLite
problem:
  - If a dispatch appears in the ledger but the balance update fails, the next stock count has two conflicting sources of truth. Replaying a completed dispatch can create a second discrepancy.
  - اگر خروج در دفتر گردش ثبت شود اما مانده به‌روز نشود، هنگام شمارش موجودی انباردار با دو عدد ناسازگار روبه‌رو می‌شود. ثبت دوبارهٔ یک خروج موفق هم می‌تواند مغایرت دیگری ایجاد کند.
solution:
  - The program records a movement and adjusts the balance together. SQLite rejects a reused event ID or a negative balance. Either failure rolls back the entire adjustment, including any new stock row created for it.
  - برنامه گردش و تغییر مانده را با هم ثبت می‌کند. SQLite شناسهٔ تکراری یا ماندهٔ منفی را نمی‌پذیرد. در هر دو حالت کل عملیات، حتی ایجاد ردیف موجودی جدید، بازگردانده می‌شود.
architecture:
  - Python validates each adjustment and passes values to parameterized SQL statements through its standard sqlite3 module. An in-memory SQLite database holds separate stock and movement tables. The connection context commits both changes or rolls them back together.
  - پایتون هر تغییر را بررسی می‌کند و با ماژول استاندارد sqlite3 مقادیر را به دستورهای پارامتری SQL می‌دهد. پایگاه دادهٔ درون‌حافظه‌ای SQLite دو جدول مجزا برای موجودی و گردش دارد. پایتون در پایان تراکنش هر دو تغییر را با هم ثبت یا بازگردانی می‌کند.
challenges:
  - A correct final balance can hide a stray movement. The checks therefore inspect both tables after rejected operations. Concurrent writers and recovery after a restart would need separate tests before operational use.
  - ماندهٔ درست ممکن است گردش اضافه‌ای را پنهان کند. به همین دلیل آزمون پس از عملیات ردشده هر دو جدول را بررسی می‌کند. پیش از استفادهٔ عملیاتی، ثبت هم‌زمان چند کاربر و بازیابی پس از راه‌اندازی مجدد به آزمون جداگانه نیاز دارد.
results:
  - The run retained two movements and five units. Both invalid operations rolled back.
  - پس از اجرا دو گردش و پنج واحد باقی ماند. هر دو عملیات نامعتبر بازگردانده شدند.
projectType: demo
status: development
featured: false
order: 40
gallery: []
cover:
  src: /media/database-management-system.webp
  alt:
    - Two accepted A12 movements and two rolled-back attempts
    - دو گردش پذیرفته‌شده و دو عملیات برگشت‌خورده برای A12
  caption:
    - Formatted output from the SQLite demo
    - خروجی قالب‌بندی‌شدهٔ اجرای نمونهٔ SQLite
seo:
  title:
    - Database Management System
    - سامانه مدیریت پایگاه داده
  description:
    - This Python and SQLite demo shows how an inventory ledger handles a duplicate dispatch and rejects a withdrawal that exceeds available stock.
    - این نمونهٔ پایتون و SQLite نشان می‌دهد دفتر موجودی چگونه جلوی ثبت تکراری یک خروج و برداشت بیش از موجودی را می‌گیرد.
uid: 666726de-0400-469c-867e-dbb65d66859a
published: true
---
## What happens when a dispatch fails?

The local demo receives eight units of item A12 and dispatches three. It then attempts two operations that should fail: shipping six more units and recording the first dispatch a second time with the same event ID.

For a stockroom or fulfillment team, a reliable movement history would make discrepancies easier to investigate. This example isolates the database rule behind that workflow. It does not include a warehouse interface, persistent storage or multi-user access.
