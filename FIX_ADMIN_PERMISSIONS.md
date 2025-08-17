# 🔧 إصلاح صلاحيات المدير

## 🚨 المشكلة:
```
هذا الحساب ليس لديه صلاحيات المدير
خطأ في الصلاحيات
```

## ✅ الحلول:

### 1️⃣ **إصلاح الصلاحيات في Supabase:**

#### أ) اذهب إلى Supabase Dashboard:
1. افتح [supabase.com](https://supabase.com)
2. اختر مشروعك
3. اذهب إلى **SQL Editor**

#### ب) نفذ الكود التالي:
```sql
-- إصلاح صلاحيات المدير
UPDATE auth.users 
SET 
  raw_app_meta_data = '{"provider": "email", "providers": ["email"], "role": "Manager"}',
  raw_user_meta_data = '{"firstName": "مدير", "lastName": "المتجر", "role": "Manager"}',
  updated_at = NOW()
WHERE email = 'admin@nooralshams.com';
```

#### ج) تحقق من النتيجة:
```sql
SELECT 
  email,
  raw_app_meta_data,
  raw_user_meta_data
FROM auth.users 
WHERE email = 'admin@nooralshams.com';
```

### 2️⃣ **إنشاء حساب مدير جديد:**

إذا لم يعمل الحل الأول، أنشئ حساب جديد:

```sql
-- حذف الحساب القديم
DELETE FROM auth.users WHERE email = 'admin@nooralshams.com';

-- إنشاء حساب جديد
INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  recovery_sent_at,
  last_sign_in_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  confirmation_token,
  email_change,
  email_change_token_new,
  recovery_token
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'admin@nooralshams.com',
  crypt('Admin123!@#', gen_salt('bf')),
  NOW(),
  NOW(),
  NOW(),
  '{"provider": "email", "providers": ["email"], "role": "Manager"}',
  '{"firstName": "مدير", "lastName": "المتجر", "role": "Manager"}',
  NOW(),
  NOW(),
  '',
  '',
  '',
  ''
);
```

### 3️⃣ **اختبار الصلاحيات:**

#### أ) في المتصفح:
1. اذهب إلى: `http://localhost:5180/`
2. اضغط على **" تسجيل دخول المدير"**
3. أدخل البيانات:
   - Email: `admin@nooralshams.com`
   - Password: `Admin123!@#`

#### ب) تحقق من Console:
افتح Developer Tools (F12) وابحث عن:
```
🔍 فحص صلاحيات المدير:
```

### 4️⃣ **إذا لم يعمل:**

#### أ) تحقق من البيانات:
```sql
-- تحقق من جميع المستخدمين
SELECT 
  email,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at
FROM auth.users 
ORDER BY created_at DESC;
```

#### ب) إعادة تعيين كلمة المرور:
```sql
-- تحديث كلمة المرور
UPDATE auth.users 
SET encrypted_password = crypt('Admin123!@#', gen_salt('bf'))
WHERE email = 'admin@nooralshams.com';
```

### 5️⃣ **التحقق النهائي:**

بعد تنفيذ الحلول، يجب أن ترى في Console:
```
🔍 فحص صلاحيات المدير: {
  user: "admin@nooralshams.com",
  detected_role: "Manager"
}
```

## 🎯 النتيجة المتوقعة:

- ✅ تسجيل دخول ناجح
- ✅ ظهور لوحة التحكم
- ✅ إمكانية الوصول لجميع أدوات الإدارة

---

**📞 إذا استمرت المشكلة:**
1. شارك رسائل Console
2. تأكد من تنفيذ كود SQL بنجاح
3. جرب إنشاء حساب جديد
