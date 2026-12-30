# سامانه مدیریت دانشجویان

پروژه تمرینی CRUD با FastAPI، SQLAlchemy، SQLite، HTML، CSS و JavaScript.

## امکانات
- ثبت دانشجو (Create)
- نمایش فهرست و جزئیات دانشجو (Read)
- ویرایش اطلاعات دانشجو (Update)
- حذف دانشجو (Delete)
- جلوگیری از ثبت ایمیل تکراری
- اعتبارسنجی ورودی‌ها با Pydantic

## اجرا

### 1) ساخت محیط مجازی
```bash
python -m venv .venv
```

فعال‌سازی در ویندوز:
```powershell
.venv\Scripts\Activate.ps1
```

فعال‌سازی در macOS/Linux:
```bash
source .venv/bin/activate
```

### 2) نصب وابستگی‌ها
```bash
pip install -r requirements.txt
```

### 3) اجرای سرور
از پوشه اصلی پروژه اجرا کنید:
```bash
uvicorn app.main:app --reload
```

### 4) باز کردن سایت
در مرورگر بروید به:
http://127.0.0.1:8000

مستندات و تست API:
http://127.0.0.1:8000/docs

## API endpoints

| Method | URL | کار |
|---|---|---|
| POST | /api/students | ثبت دانشجو |
| GET | /api/students | دریافت همه دانشجوها |
| GET | /api/students/{id} | دریافت یک دانشجو |
| PUT | /api/students/{id} | ویرایش کامل اطلاعات |
| DELETE | /api/students/{id} | حذف دانشجو |

دیتابیس SQLite با نام `students.db` به صورت خودکار در پوشه اصلی ساخته می‌شود.
