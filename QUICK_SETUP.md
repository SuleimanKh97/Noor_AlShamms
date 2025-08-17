# ⚡ إعداد سريع لـ Supabase

## 🎯 الخطوات السريعة:

### 1️⃣ إنشاء مشروع Supabase
1. اذهب إلى [supabase.com](https://supabase.com)
2. سجل دخول أو أنشئ حساب جديد
3. اضغط **"New Project"**
4. اختر اسم: `noor-al-shams-store`
5. اختر كلمة مرور قوية
6. اختر المنطقة الأقرب لك
7. انتظر 5-10 دقائق

### 2️⃣ إعداد قاعدة البيانات
1. في لوحة التحكم، اذهب إلى **SQL Editor**
2. اضغط **"New Query"**
3. انسخ محتوى ملف `supabase-schema.sql`
4. الصق في المحرر واضغط **"Run"**

### 3️⃣ إعداد Storage
1. اذهب إلى **Storage**
2. اضغط **"New Bucket"**
3. الاسم: `product-images`
4. ✅ **Public bucket**
5. اضغط **"Create bucket"**

### 4️⃣ الحصول على المفاتيح
1. اذهب إلى **Settings** > **API**
2. انسخ:
   - **Project URL**
   - **anon public key**

### 5️⃣ تحديث ملف .env
عدل ملف `.env` في مجلد المشروع:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 6️⃣ إعداد Authentication
1. اذهب إلى **Authentication** > **Settings**
2. **Site URL**: `http://localhost:5174`
3. **Redirect URLs**: `http://localhost:5174/**`

### 7️⃣ تشغيل المشروع
```bash
npm run dev
```

## ✅ التحقق من الإعداد:

بعد الإعداد، يجب أن تعمل هذه الميزات:
- ✅ عرض المنتجات
- ✅ البحث والفلترة
- ✅ عرض التصنيفات والعلامات التجارية
- ✅ طلبات واتساب
- ✅ رفع الصور (للمديرين)

## 🚨 إذا واجهت مشاكل:

1. **خطأ في الاتصال**: تحقق من مفاتيح Supabase في `.env`
2. **خطأ في الصلاحيات**: تحقق من RLS Policies
3. **خطأ في الصور**: تحقق من bucket `product-images`

## 📞 المساعدة:
- [Supabase Docs](https://supabase.com/docs)
- [Discord Community](https://discord.supabase.com)

---

**🎉 تم الإعداد بنجاح! متجر نور الشمس جاهز للعمل!**
