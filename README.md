# mortezasoleiman.ir

وب‌سایت شخصی و رزومه دوزبانه (فارسی/انگلیسی) مرتضی سلیمان کیخایی. سایت ایستا، بدون پایگاه داده و بدون مرحله build.

## ویرایش
- متن‌ها در `index.html` هستند. متن فارسی داخل تگ است و ترجمه انگلیسی در ویژگی `data-en`.
- رنگ‌ها و ظاهر: `assets/style.css`
- جایگاه نوارهای خط زمان: `inset-inline-start` و `width` هر ردیف (بازه ۱۳۸۵ تا ۱۴۰۶، هر سال ۴٫۷۶٪)
- لینک مستقیم نسخه انگلیسی: `https://mortezasoleiman.ir/?lang=en`

## انتشار (GitHub Pages)
1. در مخزن: Settings → Pages → Deploy from a branch → `main` و `/ (root)`
2. در تنظیمات DNS دامنه:
   - چهار رکورد A برای `@`: `185.199.108.153`، `185.199.109.153`، `185.199.110.153`، `185.199.111.153`
   - یک رکورد CNAME برای `www`: `mortezasoleiman.github.io`
3. بعد از فعال‌شدن دامنه، گزینه **Enforce HTTPS** را بزنید.

فونت‌ها (Vazirmatn و Markazi Text، مجوز OFL) داخل `assets/fonts` هستند و سایت به Google Fonts وابسته نیست.
