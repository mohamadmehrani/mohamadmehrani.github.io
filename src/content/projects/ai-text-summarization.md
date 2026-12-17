---
title:
  - AI Text Summarization
  - خلاصه‌سازی هوشمند متن
description:
  - This proposed summarizer would select key sentences from a report and let readers trace each quotation to its original paragraph.
  - در این طرح، ابزار خلاصه‌سازی جمله‌های کلیدی گزارش را انتخاب می‌کند و خواننده می‌تواند از هر نقل‌قول به بند اصلی برگردد.
categories:
  - Artificial Intelligence
  - Python Development
technologies:
  - Python
  - scikit-learn
  - TF-IDF
problem:
  - Frequency alone rewards repeated background material. A short preview can use up its entire space before the reader reaches the outcome.
  - تکیه بر بسامد واژه‌ها به مطالب تکراری پیش‌زمینه وزن زیادی می‌دهد. در نتیجه ممکن است پیش‌نمایش کوتاه پیش از رسیدن به نتیجه تمام شود.
solution:
  - The proposed method would rank sentences by relevance to the document, penalize overlap with earlier selections and restore reading order. It would quote existing sentences rather than generate new prose.
  - روش پیشنهادی جمله‌ها را بر اساس ارتباط با سند رتبه‌بندی می‌کند، امتیاز جمله‌های مشابه گزیده‌های قبلی را کاهش می‌دهد و ترتیب اصلی را بازمی‌گرداند. خروجی از جمله‌های موجود تشکیل می‌شود و متن تازه‌ای تولید نمی‌کند.
architecture:
  - Python would split text using language-specific punctuation and retain paragraph offsets. scikit-learn would build sparse TF-IDF vectors to weight distinctive terms. Similarity scores would guide both ranking and duplicate reduction within a sentence limit.
  - پایتون متن را با توجه به نشانه‌گذاری هر زبان به جمله تقسیم می‌کند و جایگاه آن‌ها در بندها را نگه می‌دارد. scikit-learn با بردارهای تنک TF-IDF به واژه‌های متمایز وزن می‌دهد. امتیاز شباهت برای رتبه‌بندی و حذف موارد تکراری با رعایت محدودیت تعداد جمله‌ها به کار می‌رود.
challenges:
  - An exact quotation can still mislead if a pronoun, number or exception depends on a previous sentence. Reviewers would check selected passages against their sources for missing context and omitted decisions.
  - حتی نقل‌قول دقیق هم اگر مرجع ضمیر، معنای عدد یا شرط استثنا در جملهٔ قبلی باشد می‌تواند گمراه‌کننده شود. بازبین باید گزیده را با منبع مقایسه کند تا حذف زمینه یا تصمیم مهم مشخص شود.
projectType: concept
status: planned
featured: false
order: 90
gallery: []
cover:
  src: /media/ai-text-summarization.webp
  alt:
    - Two highlighted source lines selected for a summary
    - دو خط مشخص‌شده برای خلاصه
  caption:
    - Concept illustration, not an application screenshot
    - طرح شماتیک، نه تصویر نرم‌افزار اجراشده
seo:
  title:
    - AI Text Summarization
    - خلاصه‌سازی هوشمند متن
  description:
    - This proposed summarizer would select key sentences from a report and let readers trace each quotation to its original paragraph.
    - در این طرح، ابزار خلاصه‌سازی جمله‌های کلیدی گزارش را انتخاب می‌کند و خواننده می‌تواند از هر نقل‌قول به بند اصلی برگردد.
uid: 685cc0c6-4160-4ff9-a0d3-d48aebb4afe1
published: true
---
## Finding a decision buried in meeting notes

Meeting minutes often repeat the agenda before recording a decision in a single line. In a two-sentence brief, the aim would be to include the decision and its key qualification rather than two nearly identical descriptions of the discussion.

Project leads, analysts and editorial teams could scan the selection, then open the source paragraph before quoting it. Retaining the author’s wording would be particularly useful when a deadline or exception changes the meaning of a recommendation.
