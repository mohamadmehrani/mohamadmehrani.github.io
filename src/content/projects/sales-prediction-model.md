---
title:
  - Sales Prediction Model
  - مدل پیش‌بینی فروش
description:
  - Would a sales model outperform last week’s figures? This study would compare both forecasts for each product, one day at a time.
  - آیا مدل فروش از ارقام هفتهٔ قبل پیش‌بینی بهتری می‌دهد؟ در این طرح، پیش‌بینی هر دو روش برای هر کالا به تفکیک روز مقایسه می‌شود.
categories:
  - Data Science
  - Machine Learning
technologies:
  - Python
  - pandas
  - scikit-learn
problem:
  - Random train/test splits can let a model learn from events that had not happened at the time of the forecast. That makes a retrospective score a poor guide to purchasing decisions.
  - تقسیم تصادفی داده‌های آموزش و آزمون ممکن است رویدادهایی را وارد آموزش کند که هنگام پیش‌بینی هنوز رخ نداده بودند. در این شرایط امتیاز حاصل از داده‌های گذشته معیار مناسبی برای تصمیم خرید نیست.
solution:
  - The study would simulate successive weekly planning dates. At each cutoff, the model would use only the history available then and reserve the following week for evaluation against the seasonal baseline.
  - مطالعه تاریخ‌های پیاپی برنامه‌ریزی هفتگی را شبیه‌سازی می‌کند. در هر تاریخ، مدل فقط از سابقهٔ موجود تا آن زمان استفاده می‌کند و هفتهٔ بعد برای مقایسه با خط مبنای هفتگی کنار گذاشته می‌شود.
architecture:
  - Python would run the historical simulations. pandas would align product histories to a daily calendar and create lagged sales features. A scikit-learn pipeline would fit preprocessing and regression anew for each training window.
  - پایتون شبیه‌سازی‌های تاریخی را اجرا می‌کند. pandas سوابق کالاها را با تقویم روزانه هم‌تراز می‌کند و ویژگی‌هایی از فروش روزهای قبل می‌سازد. در هر بازهٔ آموزش، مراحل پیش‌پردازش و رگرسیون در scikit-learn از نو برازش می‌شوند.
challenges:
  - Zero sales may reflect an empty shelf rather than a lack of demand. Where stock records exist, the evaluation would separate unavailable days from days with stock. No forecast accuracy or improvement over the baseline has been established.
  - فروش صفر ممکن است ناشی از خالی بودن قفسه باشد، نه نبود تقاضا. در صورت دسترسی به سوابق موجودی، روزهای اتمام کالا باید جدا از روزهای دارای موجودی ارزیابی شوند. دقت پیش‌بینی و برتری نسبت به خط مبنا هنوز مشخص نشده است.
projectType: concept
status: planned
featured: false
order: 120
gallery: []
cover:
  src: /media/sales-prediction-model.webp
  alt:
    - Illustrative time series with a shaded forecast interval
    - سری زمانی فرضی با محدودهٔ سایه‌دار پیش‌بینی
  caption:
    - Concept illustration, not an application screenshot
    - طرح شماتیک، نه تصویر نرم‌افزار اجراشده
seo:
  title:
    - Sales Prediction Model
    - مدل پیش‌بینی فروش
  description:
    - Would a sales model outperform last week’s figures? This study would compare both forecasts for each product, one day at a time.
    - آیا مدل فروش از ارقام هفتهٔ قبل پیش‌بینی بهتری می‌دهد؟ در این طرح، پیش‌بینی هر دو روش برای هر کالا به تفکیک روز مقایسه می‌شود.
uid: 4e7d8722-f478-46a4-8063-902d1d0c5fd3
published: true
---
## Would a model improve the weekly order?

At the end of Sunday, a buyer needs daily quantities for the coming week. The proposed report would put seven dated estimates beside the sales recorded on the corresponding days of the previous week. Once the week closes, the buyer could compare both approaches with actual sales.

Retail planners and inventory teams could use the comparison to decide where a model warrants further investment. Errors by product and forecast horizon would be more useful for replenishment decisions than a single average across the catalog.
