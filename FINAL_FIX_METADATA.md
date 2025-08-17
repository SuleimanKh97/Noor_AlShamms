# 🔧 إصلاح نهائي للبيانات المفقودة

## 🚨 المشكلة المكتشفة:
```
raw_user_meta_data: undefined, raw_app_meta_data: undefined
```

رغم أن `isAdmin` يعيد `true`، البيانات الأساسية مفقودة في Supabase.

## ✅ الحل:

### **1️⃣ نفذ هذا السكريبت في Supabase SQL Editor:**

```sql
-- تحديث raw_user_meta_data
UPDATE auth.users 
SET raw_user_meta_data = '{"role":"Manager","lastName":"المتجر","firstName":"مدير"}'
WHERE email = 'admin@nooralshams.com';

-- تحديث raw_app_meta_data
UPDATE auth.users 
SET raw_app_meta_data = '{"role":"Manager","provider":"email","providers":["email"]}'
WHERE email = 'admin@nooralshams.com';

-- تحديث جدول user_roles
INSERT INTO public.user_roles (user_id, role, created_at)
VALUES (
  (SELECT id FROM auth.users WHERE email = 'admin@nooralshams.com'),
  'Manager',
  NOW()
)
ON CONFLICT (user_id) 
DO UPDATE SET 
  role = 'Manager',
  updated_at = NOW();
```

### **2️⃣ تحقق من التحديث:**
```sql
SELECT 
  email,
  raw_user_meta_data,
  raw_app_meta_data
FROM auth.users 
WHERE email = 'admin@nooralshams.com';
```

### **3️⃣ يجب أن تظهر النتيجة:**
```json
{
  "email": "admin@nooralshams.com",
  "raw_user_meta_data": "{\"role\":\"Manager\",\"lastName\":\"المتجر\",\"firstName\":\"مدير\"}",
  "raw_app_meta_data": "{\"role\":\"Manager\",\"provider\":\"email\",\"providers\":[\"email\"]}"
}
```

## 🎯 بعد التحديث:

### **1️⃣ سجل خروج من التطبيق:**
- اضغط **"تسجيل الخروج"** إذا كنت مسجل دخول

### **2️⃣ سجل دخول مرة أخرى:**
- اذهب إلى: `http://localhost:5180/`
- اضغط **"👑 تسجيل دخول المدير"**
- أدخل:
  - Email: `admin@nooralshams.com`
  - Password: `Admin123!@#`

### **3️⃣ تحقق من Console:**
يجب أن تظهر الآن:
```
🔍 فحص صلاحيات المدير: {
  raw_user_meta_data: "{\"role\":\"Manager\",...}",
  raw_app_meta_data: "{\"role\":\"Manager\",...}",
  detected_role: "Manager"
}
```

### **4️⃣ تحقق من زر لوحة التحكم:**
- يجب أن يظهر زر **"⚙️ لوحة التحكم"** في الناف بار
- اضغط على الزر للوصول للوحة التحكم

## 🔧 إذا لم يعمل:

### **تحقق من RLS Policies:**
```sql
-- تأكد من وجود السياسات
SELECT * FROM pg_policies WHERE tablename = 'user_roles';
```

### **إعادة إنشاء السياسات:**
```sql
-- حذف السياسات القديمة
DROP POLICY IF EXISTS "Users can view their own role" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;

-- إنشاء سياسات جديدة
CREATE POLICY "Users can view their own role" ON public.user_roles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all roles" ON public.user_roles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE id = auth.uid() 
      AND (
        raw_user_meta_data::json->>'role' = 'Manager' OR
        raw_app_meta_data::json->>'role' = 'Manager'
      )
    )
  );
```

---

**🎉 بعد هذا الإصلاح، يجب أن يعمل كل شيء بشكل مثالي!**
