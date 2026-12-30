# راهنمای ساخت و دانلود فایل APK پرامپت‌یار

این محیط اجرایی فاقد Android SDK و Java/Gradle است؛ بنابراین فایل باینری `.apk` را نمی‌توان مستقیماً اینجا کامپایل کرد. اما تمام فایل‌های لازم برای ساخت سریع APK همین الان آماده هستند.

## روش ۱: سریع‌ترین روش (کمتر از ۵ دقیقه با PWABuilder)
1. اپلیکیشن را منتشر (Publish) کنید تا یک لینک عمومی `https` داشته باشید.
2. وارد سایت `https://www.pwabuilder.com` شوید و لینک عمومی اپلیکیشن را وارد کنید.
3. به بخش **Package for stores → Android** بروید، Package ID را روی `ir.promptyar.app` بگذارید و فایل **APK** (برای نصب مستقیم) یا **AAB** (برای انتشار در کافه‌بازار) را دانلود کنید.

> فایل‌های `public/manifest.webmanifest`، `public/sw.js` و آیکون‌های استاندارد `192×192`، `512×512` و `maskable` از قبل آماده و تنظیم شده‌اند.

## روش ۲: ساخت خودکار APK با GitHub Actions (بدون نصب Android Studio)
1. پروژه را در یک مخزن GitHub ذخیره کنید.
2. وارد تب **Actions** در GitHub شوید؛ workflow با نام **Build Android APK (Prompt Yar)** به‌صورت خودکار اجرا می‌شود (یا روی **Run workflow** کلیک کنید).
3. پس از پایان بیلد، فایل **`PromptYar-debug-apk`** را دانلود کرده و روی گوشی اندروید نصب کنید.

## نکته مهم برای انتشار در کافه‌بازار (پرداخت درون‌برنامه‌ای ۴۲۰,۰۰۰ تومان)
- در `src/utils/bazaar.ts` هوک `window.CafeBazaarBilling.purchase(sku)` با کد محصول `prompt_yar_premier_lifetime` آماده شده است.
- پیش از آپلود نهایی در پیشخان کافه‌بازار، کتابخانه **Poolakey** کافه‌بازار را در پروژه اندروید (`android/`) اضافه کرده و یک خروجی امضاشده (Signed Release APK/AAB) بگیرید.
