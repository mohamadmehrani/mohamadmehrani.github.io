---
title:
  - To-Do List Application
  - برنامهٔ فهرست کارها
description:
  - Track a short checklist in the browser or replay a sequence of task updates from JSON with a separate Python command.
  - کارهای یک نوبت را در مرورگر پیگیری کنید یا با فرمان مستقل پایتون دنبالهٔ تغییرات کارها را از روی JSON اجرا کنید.
categories:
  - Python Development
  - Software Engineering
  - Web Development
technologies:
  - Python
  - JavaScript
  - HTML
  - CSS
problem:
  - Two tasks can share the same title. Using that title as an identifier can delete the wrong item, while updating a separate progress counter can leave an incorrect total.
  - دو کار ممکن است عنوان یکسان داشته باشند. استفاده از عنوان به‌جای شناسه می‌تواند به حذف مورد اشتباه منجر شود و نگهداری شمارنده‌ای مستقل هم ممکن است تعداد نادرستی نشان دهد.
solution:
  - Each task has its own identity and completion state. The interface trims submitted text, ignores blank entries and recalculates progress from the remaining tasks after additions, changes and deletions.
  - هر کار هویت و وضعیت انجام مستقل دارد. رابط فاصله‌های اضافی را حذف می‌کند، ورودی خالی را نادیده می‌گیرد و پس از افزودن، تغییر وضعیت یا حذف، میزان پیشرفت را از روی کارهای باقی‌مانده محاسبه می‌کند.
architecture:
  - HTML provides the form and labeled checkboxes. CSS distinguishes completed items and adapts the layout to small screens. JavaScript maintains the in-memory list. The independent Python utility accepts JSON operations and returns the remaining tasks and completion count; it is not a web backend.
  - HTML فرم و کادرهای انتخاب برچسب‌دار را فراهم می‌کند. CSS کارهای انجام‌شده را متمایز و چیدمان را با صفحهٔ کوچک سازگار می‌کند. جاوااسکریپت فهرست را در حافظه نگه می‌دارد. ابزار مستقل پایتون عملیات را از JSON می‌گیرد و کارهای باقی‌مانده و تعداد انجام‌شده را برمی‌گرداند؛ این ابزار سرویس پشتیبان وب نیست.
challenges:
  - The browser removes a task by object identity. Python assigns increasing IDs and never reuses a deleted ID within a run. A test toggled one of two identically named tasks and removed the other, confirming that the remaining task kept its state.
  - مرورگر کار را بر اساس هویت شیء حذف می‌کند. پایتون شناسه‌های افزایشی می‌دهد و در همان اجرا شناسهٔ حذف‌شده را دوباره به کار نمی‌برد. در آزمون، وضعیت یکی از دو کار هم‌نام تغییر کرد و دیگری حذف شد؛ کار باقی‌مانده وضعیت خود را حفظ کرد.
results:
  - In the browser test, adding a fifth task and marking it complete changed the count from one of four to two of five. Removing that task restored the original count.
  - در آزمون مرورگر، با افزودن کار پنجم و علامت زدن آن، شمار کارهای انجام‌شده از یک مورد از چهار کار به دو مورد از پنج کار رسید. پس از حذف همان کار، شمارنده به مقدار اولیه برگشت.
projectType: demo
status: development
featured: false
order: 190
gallery: []
cover:
  src: /media/to-do-list.webp
  alt:
    - Four sample tasks with one checked item
    - چهار کار نمونه با یک مورد انجام‌شده
  caption:
    - Local demo screenshot · sample data
    - تصویر اجرای محلی با دادهٔ نمونه
seo:
  title:
    - To-Do List Application
    - برنامهٔ فهرست کارها
  description:
    - Track a short checklist in the browser or replay a sequence of task updates from JSON with a separate Python command.
    - کارهای یک نوبت را در مرورگر پیگیری کنید یا با فرمان مستقل پایتون دنبالهٔ تغییرات کارها را از روی JSON اجرا کنید.
uid: ccda6374-013f-446d-86ff-732a59750790
published: true
---
## A checklist for one review session

Before handing off a page, an editor can list the checks still needed, mark a caption as reviewed and remove an item that no longer applies. The completion count changes with the list, even when the removed task was already complete.

The browser demo suits individual reviewers, freelancers and testers who need a temporary checklist without opening a shared task board. Reloading resets the sample list. The separate Python command is useful for replaying a sequence of edits and inspecting the resulting state.
