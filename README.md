# SpotiLike (Melodigram-ready)

اپ وب موزیک با ظاهر مشابه Spotify که **ورود با شماره موبایل ایران** را قبل از دسترسی به اپ اجباری می‌کند.

## اجرا

```bash
npm install
npm run dev
```

## تنظیم ENV

1. فایل `.env.example` را به `.env` کپی کنید.
2. مقادیر زیر را در صورت نیاز تغییر دهید:

- `VITE_AUTH_BASE_URL` (پیش‌فرض: `https://melodigram.app/api`)
- `VITE_API_BASE_URL` (برای endpoint های موزیک)

## جریان لاگین

- کاربر شماره ایران وارد می‌کند (فرمت: `09xxxxxxxxx`).
- درخواست `POST /auth` با `form-data` و فیلدهای `type=phone`, `number`, `device` ارسال می‌شود.
- اگر API مستقیم توکن بدهد، کاربر وارد می‌شود.
- اگر API نیاز به کد تایید داشته باشد، فیلد `code` نمایش داده می‌شود و دوباره `POST /auth` با `code` ارسال می‌شود.
- توکن در `localStorage` با کلید `melodigram_token` ذخیره می‌شود.

## نکته

endpoint های موزیک (`/tracks/top`, `/playlists`) هنوز نمونه‌ای هستند. اگر schema دقیق Melodigram برای موزیک را بدهید، سریعاً جایگزین می‌کنم.
