-- حل شامل لإصلاح صلاحيات المدير
-- انسخ هذا الكود والصقه في SQL Editor في Supabase

-- 1. حذف المستخدم القديم
DELETE FROM auth.users WHERE email = 'admin@nooralshams.com';

-- 2. إنشاء مستخدم جديد مع الصلاحيات الصحيحة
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

-- 3. إنشاء جدول الأدوار
CREATE TABLE IF NOT EXISTS public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. إضافة دور المدير
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'Manager'
FROM auth.users 
WHERE email = 'admin@nooralshams.com';

-- 5. التحقق النهائي
SELECT 
  u.email,
  u.raw_app_meta_data,
  u.raw_user_meta_data,
  ur.role as user_role
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@nooralshams.com';
