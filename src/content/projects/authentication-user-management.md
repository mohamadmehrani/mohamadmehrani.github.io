---
title:
  - Authentication and User Management System
  - سامانه احراز هویت و مدیریت کاربران
description:
  - A design for managing workspace invitations and enforcing role changes or suspensions even while users are signed in.
  - طرح مدیریت دعوت به فضای کاری و اعمال تغییر نقش یا تعلیق حساب، حتی وقتی کاربر همچنان وارد سامانه است.
categories:
  - Backend Development
  - Software Engineering
technologies:
  - Django
  - Python
  - PostgreSQL
problem:
  - Being signed in establishes identity. It does not establish that a user still belongs to the requested workspace or may perform a particular action there.
  - ورود به سامانه هویت فرد را مشخص می‌کند، اما نشان نمی‌دهد که او هنوز عضو فضای کاری مورد نظر است یا اجازهٔ انجام یک کار مشخص را دارد.
solution:
  - The proposed workflow separates pending invitations, active memberships and suspended accounts. Each protected action would require a current membership and the relevant permission. Administrative events would record who changed what without storing credentials.
  - در فرایند پیشنهادی، دعوت در انتظار پذیرش، عضویت فعال و حساب معلق وضعیت‌های جداگانه دارند. برای هر اقدام محافظت‌شده باید عضویت کاربر معتبر باشد و مجوز متناسب با آن اقدام را داشته باشد. سابقهٔ مدیریت مشخص می‌کند چه کسی کدام تغییر را داده است، بدون اینکه اطلاعات ورود ذخیره شود.
architecture:
  - Django would handle sign-in and session identity. A Python policy layer would evaluate the account, workspace and action together. PostgreSQL would hold memberships, role assignments and the administrative history.
  - Django ورود و شناسایی کاربر در نشست را مدیریت می‌کند. لایهٔ مجوزدهی پایتون حساب، فضای کاری و نوع اقدام را با هم می‌سنجد. PostgreSQL عضویت‌ها، نقش‌های تخصیص‌یافته و سابقهٔ تغییرات مدیریتی را نگه می‌دارد.
challenges:
  - The same person may edit in one workspace and have read-only access in another. A permission matrix would cover both contexts, including a role downgrade or suspension between opening a page and submitting a change.
  - ممکن است یک نفر در فضای کاری اول ویرایشگر باشد و در فضای دیگر فقط اجازهٔ خواندن داشته باشد. جدول آزمون مجوزها باید هر دو حالت و همچنین کاهش سطح دسترسی یا تعلیق بین باز کردن صفحه و ارسال تغییر را پوشش دهد.
projectType: concept
status: planned
featured: false
order: 30
gallery: []
cover:
  src: /media/authentication-user-management.webp
  alt:
    - Three accounts with different access decisions
    - سه حساب با مجوزهای متفاوت
  caption:
    - Concept illustration, not an application screenshot
    - طرح شماتیک، نه تصویر نرم‌افزار اجراشده
seo:
  title:
    - Authentication and User Management System
    - سامانه احراز هویت و مدیریت کاربران
  description:
    - A design for managing workspace invitations and enforcing role changes or suspensions even while users are signed in.
    - طرح مدیریت دعوت به فضای کاری و اعمال تغییر نقش یا تعلیق حساب، حتی وقتی کاربر همچنان وارد سامانه است.
uid: 54545ae4-8eb9-45f3-b6fd-b29c3891bb25
published: true
---
## Access when responsibilities change

A contractor finishes editing a project but still needs to read the final report. Under this design, a workspace administrator could change the contractor’s role to viewer. An edit submitted from an already open tab would be denied, while the report would remain readable.

Organizations running shared portals could delegate routine access reviews to workspace owners. A history of invitations, role changes and suspensions would help administrators explain why someone had access at a particular time.
