# 🚀 راهنمای Deploy روی لیارا - گام به گام

این راهنما شما را قدم به قدم برای Deploy این بک‌اند تستی روی لیارا راهنمایی می‌کند.

---

## ✅ پیش‌نیازها (انجام شده)

- [x] سرور روی localhost کار می‌کند
- [x] همه endpoint ها تست شده‌اند
- [x] Dependencies نصب شده‌اند
- [x] فایل‌های پیکربندی (`liara.json`) آماده است

---

## 📋 مراحل Deploy

### گام 1️⃣: آماده‌سازی Git Repository

#### اگر Git دارید (پیشنهادی):

```powershell
# رفتن به پوشه پروژه
cd C:\Users\Hp\.gemini\antigravity\scratch\test-backend-liara

# Initialize Git
git init

# افزودن همه فایل‌ها
git add .

# اولین Commit
git commit -m "Initial commit - Test backend for Liara"
```

#### اگر می‌خواهید روی GitHub/GitLab بذارید (اختیاری):

1. یک repository جدید در GitHub/GitLab بسازید
2. Remote اضافه کنید:
```powershell
git remote add origin YOUR_REPO_URL
git branch -M main
git push -u origin main
```

> **نکته:** اگر Git ندارید، می‌توانید از روش ZIP استفاده کنید (توضیح در ادامه).

---

### گام 2️⃣: ثبت‌نام در لیارا

1. به آدرس https://liara.ir بروید
2. روی **"ثبت‌نام"** کلیک کنید
3. با ایمیل یا شماره موبایل ثبت‌نام کنید
4. کد تأیید را وارد کنید
5. وارد Dashboard شوید

---

### گام 3️⃣: ایجاد اپلیکیشن در لیارا

1. در Dashboard لیارا، روی **"+ ایجاد اپلیکیشن"** کلیک کنید

2. **تنظیمات اپلیکیشن:**
   - **نام اپلیکیشن:** `test-backend` (یا هر نام یونیک دیگری)
   - **پلتفرم:** NodeJS را انتخاب کنید
   - **پلن:** پلن رایگان یا ارزان‌ترین پلن را انتخاب کنید
   
3. روی **"ایجاد اپلیکیشن"** کلیک کنید

4. منتظر بمانید تا اپلیکیشن آماده شود (چند ثانیه)

---

### گام 4️⃣: تنظیم Environment Variables

1. در صفحه اپلیکیشن، از منوی سمت چپ **"تنظیمات"** را انتخاب کنید

2. به تب **"متغیرهای محیطی"** بروید

3. این متغیرها را اضافه کنید:

| کلید | مقدار |
|------|-------|
| `PORT` | `3000` |
| `NODE_ENV` | `production` |
| `CORS_ORIGIN` | `*` (یا دامنه فرانت شما) |

4. روی **"ذخیره متغیرها"** کلیک کنید

> **نکته:** برای الان `CORS_ORIGIN` را `*` بذارید تا از همه جا قابل دسترسی باشه.

---

### گام 5️⃣: Deploy کردن

شما سه روش برای Deploy دارید:

---

#### 🔵 روش 1: Deploy از طریق Git (پیشنهادی)

**اگر کد را در GitHub/GitLab دارید:**

1. در صفحه اپلیکیشن، به بخش **"استقرار"** بروید
2. گزینه **"GitHub"** یا **"GitLab"** را انتخاب کنید
3. اکانت Git خود را متصل کنید
4. Repository خود را انتخاب کنید
5. Branch را `main` انتخاب کنید
6. **مسیر (Path):** خالی بگذارید (چون کل repository همین پروژه است)
7. روی **"استقرار"** کلیک کنید

**برای Deploy های بعدی:**
- گزینه **"استقرار خودکار"** را فعال کنید
- از این به بعد هر Push، باعث Deploy خودکار می‌شود

---

#### 🟢 روش 2: Deploy از طریق CLI

**نصب Liara CLI:**

```powershell
npm install -g @liara/cli
```

**لاگین:**

```powershell
liara login
```

ایمیل و رمز عبور خود را وارد کنید.

**Deploy:**

```powershell
cd C:\Users\Hp\.gemini\antigravity\scratch\test-backend-liara
liara deploy --app test-backend --port 3000
```

> **نکته:** نام `test-backend` را با نام اپلیکیشنی که در گام 3 ساختید جایگزین کنید.

---

#### 🟡 روش 3: Deploy از طریق ZIP File

**آماده‌سازی ZIP:**

1. پوشه `test-backend-liara` را باز کنید
2. همه فایل‌ها **به جز** `node_modules` را انتخاب کنید
3. فایل‌ها را ZIP کنید (نام: `test-backend.zip`)

**آپلود:**

1. در Dashboard لیارا، به بخش **"استقرار"** بروید
2. گزینه **"آپلود فایل"** را انتخاب کنید
3. فایل ZIP را آپلود کنید
4. روی **"استقرار"** کلیک کنید

---

### گام 6️⃣: مشاهده لاگ‌ها

بعد از Deploy:

1. به تب **"لاگ‌ها"** بروید
2. لاگ‌های Build و Run را مشاهده کنید
3. منتظر بمانید تا پیام زیر را ببینید:
   ```
   🚀 Server is running on port 3000
   ```

اگر خطا دیدید، لاگ را بخوانید و مشکل را برطرف کنید.

---

### گام 7️⃣: تست API

بعد از Deploy موفق، لیارا یک URL به شما می‌دهد:

```
https://test-backend.liara.run
```

(یا هر نامی که انتخاب کردید)

**تست Endpoints:**

با Browser یا PowerShell تست کنید:

```powershell
# Health Check
Invoke-WebRequest -Uri https://test-backend.liara.run/health | Select-Object -Expand Content

# Info
Invoke-WebRequest -Uri https://test-backend.liara.run/api/info | Select-Object -Expand Content

# User
Invoke-WebRequest -Uri https://test-backend.liara.run/api/user/Test | Select-Object -Expand Content
```

یا در Browser:
- https://test-backend.liara.run/health
- https://test-backend.liara.run/api/info
- https://test-backend.liara.run/api/time

---

## ✅ Checklist نهایی

بعد از Deploy، این موارد را چک کنید:

- [ ] URL اپلیکیشن باز می‌شود
- [ ] `/health` وضعیت OK برمی‌گرداند
- [ ] `/api/info` اطلاعات سرور را نشان می‌دهد
- [ ] همه endpoints کار می‌کنند
- [ ] لاگ‌ها خطایی ندارند

---

## 🔄 Deploy های بعدی

**اگر تغییراتی دادید:**

### با Git:
```powershell
git add .
git commit -m "توضیح تغییرات"
git push
```

اگر Auto-Deploy فعال باشد، خودکار Deploy می‌شود. وگرنه باید دستی Deploy کنید.

### با CLI:
```powershell
liara deploy --app test-backend
```

---

## 🆘 مشکلات رایج

### 1. خطای "Build Failed"

**راه‌حل:**
- فایل `package.json` را چک کنید
- مطمئن شوید `liara.json` صحیح است
- لاگ‌های Build را بخوانید

### 2. خطای "Application crashed"

**راه‌حل:**
- Environment Variables را چک کنید
- لاگ‌های Run را بررسی کنید
- مطمئن شوید پورت صحیح است (3000)

### 3. خطای 502 Bad Gateway

**راه‌حل:**
- منتظر بمانید تا اپلیکیشن کامل بالا بیاید (30 ثانیه)
- Restart کنید: تنظیمات > راه‌اندازی مجدد

### 4. نمی‌توانم به API دسترسی داشته باشم

**راه‌حل:**
- SSL را چک کنید (باید https باشد)
- CORS را بررسی کنید
- URL را دوباره چک کنید

---

## 🎯 مرحله بعد: اتصال به Supabase

بعد از موفقیت در Deploy، می‌توانید:

1. در Environment Variables، `DATABASE_URL` را از Supabase اضافه کنید
2. کد اتصال به دیتابیس را اضافه کنید
3. دوباره Deploy کنید

---

## 📞 کمک بیشتر

- **مستندات لیارا:** https://docs.liara.ir/app-deploy/nodejs/getting-started/
- **پشتیبانی:** از Dashboard لیارا تیکت بزنید

---

**موفق باشید! 🚀**

اگر در هر مرحله‌ای به مشکل برخوردید، بهم بگید تا کمکت کنم.
