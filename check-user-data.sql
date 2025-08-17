-- التحقق من بيانات المستخدم الحالي
-- انسخ هذا الكود والصقه في SQL Editor في Supabase

-- 1. تحقق من جميع المستخدمين
SELECT 
  id,
  email,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
FROM auth.users 
ORDER BY created_at DESC;

-- 2. تحقق من المستخدم المحدد
SELECT 
  id,
  email,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
FROM auth.users 
WHERE email = 'admin@nooralshams.com';

-- 3. تحقق من جدول الأدوار إذا كان موجوداً
SELECT 
  u.email,
  ur.role,
  ur.created_at
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@nooralshams.com';
