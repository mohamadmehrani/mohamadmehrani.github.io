---
title:
  - AI Customer Support Chatbot
  - دستیار هوش مصنوعی پشتیبانی مشتری
description:
  - An offline, rule-based support chat demo for returns and shipment tracking. It tests English conversation flows without an AI model.
  - نمونهٔ آفلاین پشتیبانی برای مرجوعی و رهگیری مرسوله که روند گفت‌وگوی انگلیسی را با قواعد ثابت و بدون مدل هوش مصنوعی می‌آزماید.
categories:
  - Artificial Intelligence
  - Automation
technologies:
  - JavaScript
  - DOM
problem:
  - Customers often need a quick navigation hint, but a general policy answer can sound like a promise about a specific order. That distinction matters most when a customer expects money back.
  - مشتری اغلب فقط می‌خواهد مسیر انجام کار را بداند، اما ممکن است راهنمای عمومی را تعهدی دربارهٔ سفارش خودش تلقی کند. این تفاوت هنگام انتظار برای بازگشت وجه اهمیت بیشتری دارد.
solution:
  - The assistant selects a prepared response for a small set of English terms. Messages outside those topics receive a fallback that explains the limits of the service rather than guessing at the customer’s situation.
  - دستیار با تشخیص چند واژهٔ انگلیسی، پاسخی از پیش نوشته‌شده را انتخاب می‌کند. برای پیام‌های خارج از این موضوعات، به‌جای حدس زدن وضعیت مشتری، محدودهٔ پاسخ‌گویی را توضیح می‌دهد.
architecture:
  - JavaScript checks the message against ordered regular expressions. The browser’s DOM displays the question and answer as plain text in a local transcript. There are no model calls, account integrations or network requests.
  - جاوااسکریپت پیام را به‌ترتیب با الگوهای متنی مقایسه می‌کند. مرورگر از طریق DOM پرسش و پاسخ را به‌صورت متن ساده در گفت‌وگوی محلی نمایش می‌دهد. برنامه مدلی را فراخوانی نمی‌کند و به حساب کاربر یا شبکه متصل نیست.
challenges:
  - If a question mentions both returns and tracking, the first matching rule wins. Keywords also miss negation. Before considering a language model, the next evaluation would compare ambiguous questions with responses selected by support staff.
  - اگر پرسشی هم به مرجوعی و هم به رهگیری اشاره کند، نخستین قاعدهٔ منطبق پاسخ را تعیین می‌کند. تطبیق واژه‌ها مفهوم نفی را هم تشخیص نمی‌دهد. پیش از بررسی مدل زبانی، گام بعدی مقایسهٔ پاسخ به پرسش‌های مبهم با انتخاب کارشناسان پشتیبانی است.
results:
  - Browser tests exercised returns, tracking and the fallback response. No order was queried and no ticket was sent.
  - در مرورگر، پاسخ مرجوعی، رهگیری و حالت ناشناخته آزموده شد. هیچ سفارشی استعلام و هیچ تیکتی ارسال نشد.
projectType: demo
status: development
featured: false
order: 50
gallery: []
cover:
  src: /media/ai-customer-support-chatbot.webp
  alt:
    - Local FAQ showing the fixed reply for returns
    - نمایش پاسخ ثابت پرسش مرجوعی در نمونهٔ محلی
  caption:
    - Local demo screenshot · sample data
    - تصویر اجرای محلی با دادهٔ نمونه
seo:
  title:
    - AI Customer Support Chatbot
    - دستیار هوش مصنوعی پشتیبانی مشتری
  description:
    - An offline, rule-based support chat demo for returns and shipment tracking. It tests English conversation flows without an AI model.
    - نمونهٔ آفلاین پشتیبانی برای مرجوعی و رهگیری مرسوله که روند گفت‌وگوی انگلیسی را با قواعد ثابت و بدون مدل هوش مصنوعی می‌آزماید.
uid: c8562feb-e597-4004-96eb-fe9bb472914a
published: true
---
## Where self-service should stop

An online shopper asks, “How do I return an item?” The demo explains where to start a return and leaves eligibility to a person. A tracking question points to the dispatch email. A request to change an address gets a suggestion to contact a specialist.

Retailers and support leads could use this prototype to review wording and decide which questions are safe to answer without account access. The conversation runs locally in English. It cannot look up an order, approve a refund or transfer a live conversation.
