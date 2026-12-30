# mortezasoleiman.ir

وب‌سایت شخصی و رزومه دوزبانه (فارسی/انگلیسی) مرتضی سلیمان کیخایی. سایت ایستا، بدون پایگاه داده و بدون مرحله build؛ بنابراین روی هاست PHP 8.1 نیز بدون نیاز به دیتابیس اجرا می‌شود.

## ویرایش
- متن‌ها در `index.html` هستند. متن فارسی داخل تگ است و ترجمه انگلیسی در ویژگی `data-en`.
- رنگ‌ها و ظاهر: `assets/style.css`
- رفتارهای صفحه و تغییر زبان: `assets/main.js`
- فونت‌ها: `assets/fonts`
- لینک مستقیم نسخه انگلیسی: `https://www.mortezasoleiman.ir/?lang=en`

## انتشار خودکار روی هاست با FTP
با هر push به شاخه `main`، GitHub Actions فایل‌های سایت را با FTP روی هاست منتشر می‌کند. اجرای دستی نیز از مسیر Actions → Deploy personal website → Run workflow امکان‌پذیر است.

در Settings → Secrets and variables → Actions این Secrets را تعریف کنید:
- `FTP_SERVER`: آدرس سرور FTP هاست
- `FTP_USERNAME`: نام کاربری FTP
- `FTP_PASSWORD`: رمز FTP
- `FTP_PORT`: پورت FTP؛ معمولاً `21`
- `FTP_SERVER_DIR`: مسیر پوشه مقصد از ریشه حساب FTP، با اسلش در انتها؛ مثلاً `public_html/` یا `domains/example.com/public_html/` مطابق ریشه‌ای که حساب FTP نشان می‌دهد.

**مهم:** مسیر مقصد باید پوشه‌ای باشد که فایل `index.html` مستقیماً در آن قرار می‌گیرد. رمز FTP را در فایل‌ها یا کد مخزن قرار ندهید؛ فقط از GitHub Secrets استفاده کنید. این Workflow فایل‌های مخزن را منتشر می‌کند و گزینه پاک‌کردن کامل مقصد را فعال نکرده است.

## دامنه و DNS
دامنه اصلی سایت `www.mortezasoleiman.ir` است. در پنل DNS دامنه، رکوردها را مطابق IP و راهنمایی که شرکت هاستینگ برای همین هاست اعلام کرده تنظیم کنید. پس از انتشار، SSL را در DirectAdmin فعال کنید و سپس دسترسی HTTPS را بررسی کنید.

فونت‌ها (Vazirmatn و Markazi Text، مجوز OFL) داخل `assets/fonts` هستند و سایت به Google Fonts وابسته نیست.
