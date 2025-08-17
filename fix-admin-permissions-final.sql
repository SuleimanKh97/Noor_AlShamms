-- إصلاح صلاحيات المدير - الحل النهائي
-- انسخ هذا الكود والصقه في SQL Editor في Supabase

-- 1. تحقق من المستخدم الحالي
SELECT 
  id,
  email,
  raw_app_meta_data,
  raw_user_meta_data,
  user_metadata,
  app_metadata,
  created_at
FROM auth.users 
WHERE email = 'admin@nooralshams.com';

-- 2. تحديث الصلاحيات في جميع الحقول المطلوبة
UPDATE auth.users 
SET 
  raw_app_meta_data = '{"provider": "email", "providers": ["email"], "role": "Manager"}',
  raw_user_meta_data = '{"firstName": "مدير", "lastName": "المتجر", "role": "Manager"}',
  user_metadata = '{"firstName": "مدير", "lastName": "المتجر", "role": "Manager"}',
  app_metadata = '{"provider": "email", "providers": ["email"], "role": "Manager"}',
  updated_at = NOW()
WHERE email = 'admin@nooralshams.com';

-- 3. التحقق من التحديث
SELECT 
  id,
  email,
  raw_app_meta_data,
  raw_user_meta_data,
  user_metadata,
  app_metadata,
  updated_at
FROM auth.users 
WHERE email = 'admin@nooralshams.com';

-- 4. إنشاء جدول الأدوار إذا لم يكن موجوداً
CREATE TABLE IF NOT EXISTS public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. إضافة دور المدير للمستخدم
INSERT INTO public.user_roles (user_id, role)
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
  u.user_metadata,
  u.app_metadata,
  ur.role as user_role
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@nooralshams.com';

-- 7. إنشاء RLS Policy للوصول للجدول
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own roles" ON public.user_roles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all roles" ON public.user_roles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE id = auth.uid() 
      AND (
        user_metadata->>'role' = 'Manager' OR
        app_metadata->>'role' = 'Manager'
      )
    )
  );
