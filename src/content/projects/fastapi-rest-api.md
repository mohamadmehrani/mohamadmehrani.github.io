---
title:
  - FastAPI REST API
  - رابط REST با فست‌اِی‌پی‌آی
description:
  - A reservation API design for mobile and web clients that need to retry a booking safely after a network timeout.
  - طرح رابط رزرو برای برنامه‌های موبایل و وب که پس از قطع ارتباط بتوانند درخواست را بدون ایجاد رزرو تکراری دوباره بفرستند.
categories:
  - REST API
  - Backend Development
  - Python Development
technologies:
  - FastAPI
  - Pydantic
  - SQLite
problem:
  - A timeout tells the client that it missed a response, not whether the database committed the reservation. Treating every retry as a new request risks duplicate records.
  - پایان مهلت انتظار فقط به معنی نرسیدن پاسخ است و وضعیت ثبت رزرو در پایگاه داده را مشخص نمی‌کند. اگر هر تلاش مجدد درخواستی تازه تلقی شود، احتمال ثبت تکراری وجود دارد.
solution:
  - The client would assign one key to each intended booking and reuse it on retries. An identical retry would return the stored confirmation. Reusing that key for a different room or interval would return HTTP 409 so the app could ask the user to review the change.
  - برنامه برای هر رزرو یک کلید می‌سازد و در تلاش‌های مجدد همان کلید را می‌فرستد. تکرار درخواست یکسان، تأییدیهٔ ذخیره‌شده را برمی‌گرداند. استفاده از همان کلید برای اتاق یا بازه‌ای متفاوت پاسخ HTTP 409 می‌دهد تا برنامه از کاربر بخواهد تغییر را بررسی کند.
architecture:
  - FastAPI would expose the reservation routes and generate an OpenAPI contract. Pydantic would validate room identifiers, time zones and interval boundaries. SQLite would enforce a unique key per caller and store the normalized request, booking and response in one transaction.
  - FastAPI مسیرهای رزرو را ارائه و قرارداد OpenAPI را تولید می‌کند. Pydantic شناسهٔ اتاق، منطقهٔ زمانی و ابتدا و انتهای بازه را می‌سنجد. SQLite یکتایی کلید را برای هر درخواست‌کننده تضمین می‌کند و درخواست استانداردشده، رزرو و پاسخ را در یک تراکنش ذخیره می‌کند.
challenges:
  - "Equivalent times can carry different UTC offsets, so comparisons would use UTC. Tests should distinguish simultaneous retries from two customers competing for the same slot: preventing duplicate requests alone does not enforce room availability."
  - یک زمان ممکن است با اختلاف ساعت‌های متفاوت نوشته شود؛ بنابراین مقایسه باید بر مبنای UTC باشد. در آزمون‌ها باید تکرار هم‌زمان یک درخواست را از رقابت دو مشتری برای یک بازه جدا کرد. کنترل درخواست تکراری به‌تنهایی آزاد بودن اتاق را تضمین نمی‌کند.
projectType: concept
status: planned
featured: false
order: 20
gallery: []
cover:
  src: /media/fastapi-rest-api.webp
  alt:
    - Reservation request and a single HTTP 201 response
    - درخواست رزرو و یک پاسخ ۲۰۱
  caption:
    - Concept illustration, not an application screenshot
    - طرح شماتیک، نه تصویر نرم‌افزار اجراشده
seo:
  title:
    - FastAPI REST API
    - رابط REST با فست‌اِی‌پی‌آی
  description:
    - A reservation API design for mobile and web clients that need to retry a booking safely after a network timeout.
    - طرح رابط رزرو برای برنامه‌های موبایل و وب که پس از قطع ارتباط بتوانند درخواست را بدون ایجاد رزرو تکراری دوباره بفرستند.
uid: 922cc70b-eab4-4914-b214-de6a86a68ddc
published: true
---
## When a booking succeeds but the reply never arrives

Consider a coworking app that loses connectivity just after a member books room B for 09:00 UTC. The member taps again. With the proposed API, the app would reuse its original request key and receive the same booking ID, even if the first confirmation never reached the phone.

Booking platforms and internal scheduling tools could give customers a clear recovery path and spare support teams the work of reconciling duplicate confirmations. The API contract would also tell client developers which failures are safe to retry.
