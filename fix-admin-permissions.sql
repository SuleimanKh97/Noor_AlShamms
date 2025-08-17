-- إصلاح صلاحيات المدير لمتجر نور الشمس
-- انسخ هذا الكود والصقه في SQL Editor في Supabase

-- 1. أولاً، تحقق من وجود المستخدم
SELECT 
  id,
  email,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at
FROM auth.users 
WHERE email = 'admin@nooralshams.com';

-- 2. تحديث صلاحيات المستخدم إلى Manager
UPDATE auth.users 
SET 
  raw_app_meta_data = '{"provider": "email", "providers": ["email"], "role": "Manager"}',
  raw_user_meta_data = '{"firstName": "مدير", "lastName": "المتجر", "role": "Manager"}',
  updated_at = NOW()
WHERE email = 'admin@nooralshams.com';

-- 3. التحقق من التحديث
SELECT 
  id,
  email,
  raw_app_meta_data,
  raw_user_meta_data,
  updated_at
FROM auth.users 
WHERE email = 'admin@nooralshams.com';

-- 4. إنشاء جدول الأدوار إذا لم يكن موجوداً
CREATE TABLE IF NOT EXISTS user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. إضافة دور المدير للمستخدم
INSERT INTO user_roles (user_id, role)
SELECT id, 'Manager'
FROM auth.users 
WHERE email = 'admin@nooralshams.com'
ON CONFLICT (user_id) DO UPDATE SET 
  role = 'Manager',
  updated_at = NOW();

-- 6. التحقق النهائي
SELECT 
  u.email,
  u.raw_app_meta_data,
  u.raw_user_meta_data,
  ur.role
FROM auth.users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@nooralshams.com';
