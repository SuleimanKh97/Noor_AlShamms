# 🔧 حل مشكلة Supabase

## 🚨 المشكلة:
```
POST https://your-project.supabase.co/auth/v1/token?grant_type=password net::ERR_NAME_NOT_RESOLVED
```

## ✅ الحلول:

### 1️⃣ إعادة تشغيل المشروع:
```bash
# أوقف المشروع (Ctrl+C)
# ثم أعد تشغيله
npm run dev
```

### 2️⃣ التحقق من ملف .env:
تأكد من أن ملف `.env` يحتوي على:
```env
VITE_SUPABASE_URL=https://xnacfevdkjbiqcejbqqh.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhY
mFzZSIsInJlZiI6InhuYWNmZXZka2piaXFjZWpicXFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NT
UyNTU0MTQsImV4cCI6MjA3MDgzMTQxNH0.4mbTX_WMvR695FmGcFk-2-KxecaY9lQafv8y4S0aK3g
```

### 3️⃣ مسح Cache:
```bash
# حذف node_modules وإعادة التثبيت
rm -rf node_modules
npm install

# أو مسح cache فقط
npm run dev -- --force
```

### 4️⃣ التحقق من المتصفح:
1. افتح Developer Tools (F12)
2. اذهب إلى Console
3. ابحث عن رسائل الخطأ
4. تأكد من أن المفاتيح تُقرأ بشكل صحيح

### 5️⃣ اختبار الاتصال:
افتح المتصفح واذهب إلى:
```
http://localhost:5178/
```

ثم افتح Console واكتب:
```javascript
console.log('URL:', import.meta.env.VITE_SUPABASE_URL)
console.log('Key:', import.meta.env.VITE_SUPABASE_ANON_KEY ? 'موجود' : 'مفقود')
```

## 🎯 إذا لم يعمل:

### أ) إعادة إنشاء ملف .env:
```bash
# احذف الملف الحالي
rm .env

# أنشئ ملف جديد
echo "VITE_SUPABASE_URL=https://xnacfevdkjbiqcejbqqh.supabase.co" > .env
echo "VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhY
mFzZSIsInJlZiI6InhuYWNmZXZka2piaXFjZWpicXFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NT
UyNTU0MTQsImV4cCI6MjA3MDgzMTQxNH0.4mbTX_WMvR695FmGcFk-2-KxecaY9lQafv8y4S0aK3g" >> .env
```

### ب) التحقق من Supabase:
1. اذهب إلى [supabase.com](https://supabase.com)
2. تأكد من أن المشروع يعمل
3. تحقق من المفاتيح في Settings > API

### ج) استخدام مفاتيح جديدة:
إذا لم تعمل المفاتيح الحالية، أنشئ مفاتيح جديدة من Supabase.

## 📞 المساعدة:

إذا استمرت المشكلة:
1. شارك رسائل الخطأ من Console
2. تأكد من أن الإنترنت يعمل
3. جرب متصفح مختلف

---

**🎯 الهدف**: إصلاح مشكلة الاتصال بـ Supabase
