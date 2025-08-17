-- إنشاء حساب مدير لمتجر نور الشمس
-- انسخ هذا الكود والصقه في SQL Editor في Supabase

-- إنشاء حساب مدير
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
  '{"firstName": "مدير", "lastName": "المتجر"}',
  NOW(),
  NOW(),
  '',
  '',
  '',
  ''
);

-- التحقق من إنشاء المستخدم
SELECT 
  id,
  email,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at
FROM auth.users 
WHERE email = 'admin@nooralshams.com';
