# 🧪 Test Backend for Liara

یک بک‌اند تستی ساده با Node.js و Express برای یادگیری Deploy روی لیارا.

## 📋 فهرست Endpoints

| Endpoint | Method | توضیحات |
|----------|--------|---------|
| `/` | GET | صفحه اصلی - لیست endpoints |
| `/health` | GET | بررسی سلامت سرور |
| `/api/info` | GET | اطلاعات سرور (نسخه Node، حافظه، ...) |
| `/api/echo` | POST | برگرداندن دیتای ارسالی |
| `/api/user/:name` | GET | پیام سلام با نام کاربر |
| `/api/time` | GET | زمان فعلی سرور |
| `/api/db-test` | GET | تست اتصال دیتابیس |

## 🚀 راه‌اندازی محلی

### 1. نصب Dependencies

```bash
npm install
```

### 2. ایجاد فایل .env

```bash
cp .env.example .env
```

سپس مقادیر را در `.env` تنظیم کنید.

### 3. اجرای سرور

```bash
npm start
```

سرور روی `http://localhost:3000` اجرا می‌شود.

## 🧪 تست Endpoints

### با Browser:

```
http://localhost:3000/health
http://localhost:3000/api/info
http://localhost:3000/api/user/سینا
http://localhost:3000/api/time
```

### با cURL:

```bash
# Health Check
curl http://localhost:3000/health

# Info
curl http://localhost:3000/api/info

# Echo (POST)
curl -X POST http://localhost:3000/api/echo \
  -H "Content-Type: application/json" \
  -d '{"message": "سلام لیارا"}'

# Database Test
curl http://localhost:3000/api/db-test
```

### با PowerShell:

```powershell
# Health Check
Invoke-WebRequest -Uri http://localhost:3000/health | Select-Object -Expand Content

# Echo (POST)
$body = @{ message = "سلام لیارا" } | ConvertTo-Json
Invoke-WebRequest -Uri http://localhost:3000/api/echo -Method POST -Body $body -ContentType "application/json" | Select-Object -Expand Content
```

## 📦 ساختار پروژه

```
test-backend-liara/
├── server.js          # کد اصلی سرور
├── package.json       # Dependencies
├── liara.json         # تنظیمات لیارا
├── .env.example       # نمونه متغیرهای محیطی
├── .gitignore         # فایل‌های ignore شده
└── README.md          # این فایل
```

## 🔧 Environment Variables

در لیارا باید این متغیرها را تنظیم کنید:

- `PORT`: پورت سرور (پیش‌فرض: 3000)
- `NODE_ENV`: محیط اجرا (production)
- `CORS_ORIGIN`: دامنه فرانت شما
- `DATABASE_URL`: (اختیاری) رشته اتصال Supabase

## 📝 نکات Deploy روی لیارا

1. **نام اپلیکیشن** در `liara.json` را یونیک انتخاب کنید
2. **Environment Variables** را در Dashboard لیارا تنظیم کنید
3. **Port 3000** را حفظ کنید (یا در هر دو جا تغییر دهید)
4. بعد از Deploy، لاگ‌ها را چک کنید

## ✅ Checklist قبل از Deploy

- [ ] `npm install` اجرا شده و کار می‌کند
- [ ] سرور در محیط local بدون خطا اجرا می‌شود
- [ ] همه endpoints تست شده‌اند
- [ ] `.env` در `.gitignore` است
- [ ] `liara.json` صحیح تنظیم شده
- [ ] نام اپلیکیشن در `liara.json` یونیک است

## 🎯 مراحل Deploy

1. ✅ ثبت‌نام در لیارا
2. ✅ ایجاد اپلیکیشن جدید (NodeJS)
3. ✅ تنظیم Environment Variables
4. ✅ Deploy (از طریق Git, CLI, یا ZIP)
5. ✅ بررسی لاگ‌ها
6. ✅ تست endpoints

موفق باشید! 🚀
