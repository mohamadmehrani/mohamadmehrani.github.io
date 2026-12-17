---
title:
  - Django Management System
  - سامانه مدیریت با جنگو
description:
  - A proposed Django procurement portal that ties each approval to the exact purchase request a manager reviewed.
  - طرح سامانهٔ تدارکات با Django که هر تأیید را به همان نسخه‌ای از درخواست خرید پیوند می‌دهد که مدیر بررسی کرده است.
categories:
  - Backend Development
  - Web Development
  - Python Development
technologies:
  - Django
  - PostgreSQL
problem:
  - Email captures agreement at a point in time. If someone later edits the attached spreadsheet, the approval and the items it covered can drift apart.
  - ایمیل موافقت مدیر را در یک لحظه ثبت می‌کند. اگر بعداً کسی فایل پیوست را ویرایش کند، تشخیص اینکه تأیید مدیر شامل کدام اقلام بوده دشوار می‌شود.
solution:
  - Each submission would create a numbered revision. Reviewers could compare line items, request changes or record a decision. A resubmission would retain earlier decisions as history and require a fresh approval for the revised items.
  - هر بار ارسال، نسخه‌ای شماره‌دار می‌سازد. بازبین می‌تواند اقلام را مقایسه کند، اصلاح بخواهد یا تصمیمش را ثبت کند. با ارسال دوباره، تصمیم‌های قبلی در تاریخچه می‌مانند و نسخهٔ تازه به تأیید جداگانه نیاز دارد.
architecture:
  - Django forms would validate quantities and item details. A Python service would check the reviewer’s authority and the permitted status change. PostgreSQL would store the request, its revisions and the decision history, committing each decision and its audit entry in one transaction.
  - فرم‌های Django تعداد و مشخصات اقلام را اعتبارسنجی می‌کنند. یک سرویس پایتون اختیار بازبین و مجاز بودن تغییر وضعیت را بررسی می‌کند. PostgreSQL درخواست، نسخه‌ها و سوابق تصمیم‌گیری را نگه می‌دارد و هر تصمیم را همراه رویداد مربوط به آن در یک تراکنش ثبت می‌کند.
challenges:
  - Two reviewers can open the same revision before either submits a decision. The service would lock the request row, recheck its revision and status, then reject a stale action. A concurrency test should confirm that only one final decision can take effect.
  - ممکن است دو بازبین هم‌زمان یک نسخه را باز کنند. سرویس باید رکورد درخواست را قفل کند، شمارهٔ نسخه و وضعیت را دوباره بسنجد و اقدام مبتنی بر اطلاعات قدیمی را نپذیرد. آزمون هم‌زمانی باید نشان دهد که فقط یک تصمیم نهایی اعمال می‌شود.
projectType: concept
status: planned
featured: false
order: 10
gallery: []
cover:
  src: /media/django-management-system.webp
  alt:
    - Three approval lanes ending in a recorded decision
    - سه ستون بررسی درخواست تا ثبت تصمیم
  caption:
    - Concept illustration, not an application screenshot
    - طرح شماتیک، نه تصویر نرم‌افزار اجراشده
seo:
  title:
    - Django Management System
    - سامانه مدیریت با جنگو
  description:
    - A proposed Django procurement portal that ties each approval to the exact purchase request a manager reviewed.
    - طرح سامانهٔ تدارکات با Django که هر تأیید را به همان نسخه‌ای از درخواست خرید پیوند می‌دهد که مدیر بررسی کرده است.
uid: a9d1c4c8-8991-45ef-b204-23e611e38d29
published: true
---
## Which purchase did the manager approve?

An office manager requests three monitors. After approval, a fourth employee joins the team. In the proposed portal, adding another monitor would reopen the request and highlight the change. Purchasing could still see who approved the original three, but could not use that decision to order four.

For department heads, buyers and finance teams, the practical benefit would be a shared record of the decision. A buyer could check the approved quantity before placing an order, and finance could investigate a disputed invoice without reconstructing an email thread.
