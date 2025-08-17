-- 🔧 إصلاح نهائي يعمل بدون أخطاء
-- المشكلة: raw_user_meta_data و raw_app_meta_data غير موجودة

-- 1️⃣ تحقق من البيانات الحالية
SELECT 
  id,
  email,
  raw_user_meta_data,
  raw_app_meta_data
FROM auth.users 
WHERE email = 'admin@nooralshams.com';

-- 2️⃣ تحديث raw_user_meta_data
UPDATE auth.users 
SET raw_user_meta_data = '{"role":"Manager","lastName":"المتجر","firstName":"مدير"}'
WHERE email = 'admin@nooralshams.com';

-- 3️⃣ تحديث raw_app_meta_data
UPDATE auth.users 
SET raw_app_meta_data = '{"role":"Manager","provider":"email","providers":["email"]}'
WHERE email = 'admin@nooralshams.com';

-- 4️⃣ التحقق من التحديث
SELECT 
  id,
  email,
  raw_user_meta_data,
  raw_app_meta_data
FROM auth.users 
WHERE email = 'admin@nooralshams.com';

-- 5️⃣ حذف السجل القديم من user_roles (إذا وجد)
DELETE FROM public.user_roles 
WHERE user_id = (SELECT id FROM auth.users WHERE email = 'admin@nooralshams.com');

-- 6️⃣ إضافة السجل الجديد في user_roles
INSERT INTO public.user_roles (user_id, role, created_at)
VALUES (
  (SELECT id FROM auth.users WHERE email = 'admin@nooralshams.com'),
  'Manager',
  NOW()
);

-- 7️⃣ التحقق من جدول user_roles
SELECT 
  ur.user_id,
  ur.role,
  u.email
FROM public.user_roles ur
JOIN auth.users u ON ur.user_id = u.id
WHERE u.email = 'admin@nooralshams.com';
