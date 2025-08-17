# 🔧 إصلاح نهائي شامل

## 🚨 المشكلة:
```
raw_user_meta_data: undefined, raw_app_meta_data: undefined
user role: authenticated
```

## ✅ الحل الشامل:

### **1️⃣ نفذ هذا السكريبت في Supabase SQL Editor:**

```sql
-- تحديث البيانات في auth.users
UPDATE auth.users 
SET raw_user_meta_data = '{"role":"Manager","lastName":"المتجر","firstName":"مدير"}'
WHERE email = 'admin@nooralshams.com';

UPDATE auth.users 
SET raw_app_meta_data = '{"role":"Manager","provider":"email","providers":["email"]}'
WHERE email = 'admin@nooralshams.com';

-- تأكد من وجود السجل في user_roles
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

### **1️⃣ سجل خروج من التطبيق**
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
AdminPanel - Admin status: true
```

### **4️⃣ تحقق من زر لوحة التحكم:**
- يجب أن يظهر زر **"⚙️ لوحة التحكم"** في الناف بار
- اضغط على الزر للوصول للوحة التحكم

## 🔧 التحديثات المطبقة:

### **1️⃣ في AdminPanel.jsx:**
- تم إضافة `useState` و `useEffect` للتحقق من صلاحيات المدير
- تم إضافة حالة التحميل
- تم إصلاح التحقق من `isAdmin()` بدلاً من `currentUser.role`

### **2️⃣ في api.js:**
- تم إضافة تشخيص شامل
- تم إصلاح فحص البيانات من Supabase

## 📞 إذا استمرت المشكلة:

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

**🎉 هذا الإصلاح الشامل يجب أن يحل جميع المشاكل!**
