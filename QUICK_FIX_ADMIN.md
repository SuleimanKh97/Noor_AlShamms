# 🚀 إصلاح سريع لصلاحيات المدير

## 🚨 المشكلة الحالية:
```
صار يسجل دخول تمام بس ما بقدر يعمل اشي
غير مصرح بالدخول
يجب أن تكون مديراً للوصول إلى لوحة التحكم
دورك الحالي: authenticated
```

## ✅ الحل السريع:

### 1️⃣ **نفذ هذا الكود في Supabase SQL Editor:**

```sql
-- إصلاح فوري لصلاحيات المدير
UPDATE auth.users 
SET 
  raw_app_meta_data = '{"provider": "email", "providers": ["email"], "role": "Manager"}',
  raw_user_meta_data = '{"firstName": "مدير", "lastName": "المتجر", "role": "Manager"}',
  updated_at = NOW()
WHERE email = 'admin@nooralshams.com';
```

### 2️⃣ **تحقق من النتيجة:**
```sql
SELECT 
  email,
  raw_app_meta_data,
  raw_user_meta_data
FROM auth.users 
WHERE email = 'admin@nooralshams.com';
```

### 3️⃣ **اختبار في المتصفح:**
1. اذهب إلى: `http://localhost:5180/`
2. اضغط **"تسجيل خروج"** (إذا كنت مسجل دخول)
3. اضغط **" تسجيل دخول المدير"**
4. أدخل:
   - Email: `admin@nooralshams.com`
   - Password: `Admin123!@#`

### 4️⃣ **تحقق من Console:**
افتح Developer Tools (F12) وابحث عن:
```
🔍 فحص صلاحيات المدير: {
  detected_role: "Manager"
}
```

## 🎯 النتيجة المتوقعة:

بعد تنفيذ الكود، يجب أن ترى:
- ✅ `detected_role: "Manager"`
- ✅ إمكانية الوصول للوحة التحكم
- ✅ جميع أدوات الإدارة متاحة

## 🔧 إذا لم يعمل:

### **الحل البديل - إنشاء حساب جديد:**
```sql
-- حذف الحساب القديم
DELETE FROM auth.users WHERE email = 'admin@nooralshams.com';

-- إنشاء حساب جديد مع الصلاحيات الصحيحة
INSERT INTO auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, recovery_sent_at, last_sign_in_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, recovery_token
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'admin@nooralshams.com',
  crypt('Admin123!@#', gen_salt('bf')),
  NOW(), NOW(), NOW(),
  '{"firstName": "مدير", "lastName": "المتجر", "role": "Manager"}',
  '{"provider": "email", "providers": ["email"], "role": "Manager"}',
  NOW(), NOW(),
  '', '', '', ''
);
```

## 📞 إذا استمرت المشكلة:

1. شارك رسائل Console معي
2. تأكد من تنفيذ كود SQL بنجاح
3. جرب الحل البديل

---

**⚡ هذا الحل يجب أن يعمل فوراً!**
