-- 🔍 التحقق من البيانات في Supabase

-- 1️⃣ تحقق من بيانات المستخدم
SELECT 
  id,
  email,
  raw_user_meta_data,
  raw_app_meta_data
FROM auth.users 
WHERE email = 'admin@nooralshams.com';

-- 2️⃣ تحقق من جدول user_roles
SELECT 
  ur.user_id,
  ur.role,
  u.email
FROM public.user_roles ur
JOIN auth.users u ON ur.user_id = u.id
WHERE u.email = 'admin@nooralshams.com';

-- 3️⃣ إذا كانت البيانات مفقودة، نفذ هذا التحديث:
UPDATE auth.users 
SET raw_user_meta_data = '{"role":"Manager","lastName":"المتجر","firstName":"مدير"}'
WHERE email = 'admin@nooralshams.com';

UPDATE auth.users 
SET raw_app_meta_data = '{"role":"Manager","provider":"email","providers":["email"]}'
WHERE email = 'admin@nooralshams.com';

-- 4️⃣ تأكد من وجود السجل في user_roles
INSERT INTO public.user_roles (user_id, role, created_at)
SELECT 
  u.id,
  'Manager',
  NOW()
FROM auth.users u
WHERE u.email = 'admin@nooralshams.com'
AND NOT EXISTS (
  SELECT 1 FROM public.user_roles ur 
  WHERE ur.user_id = u.id
);

-- 5️⃣ التحقق النهائي
SELECT 
  'User Data' as check_type,
  email,
  raw_user_meta_data,
  raw_app_meta_data
FROM auth.users 
WHERE email = 'admin@nooralshams.com'

UNION ALL

SELECT 
  'Role Data' as check_type,
  u.email,
  ur.role as raw_user_meta_data,
  ur.created_at::text as raw_app_meta_data
FROM public.user_roles ur
JOIN auth.users u ON ur.user_id = u.id
WHERE u.email = 'admin@nooralshams.com';
