# 🚀 دليل إعداد Supabase لمتجر نور الشمس

## 📋 الخطوات الأساسية

### 1. إنشاء حساب Supabase
1. اذهب إلى [supabase.com](https://supabase.com)
2. اضغط على "Start your project"
3. سجل حساب جديد أو سجل دخول
4. اضغط على "New Project"

### 2. إنشاء مشروع جديد
1. اختر اسم للمشروع: `noor-al-shams-store`
2. اختر كلمة مرور قوية لقاعدة البيانات
3. اختر المنطقة الأقرب لك
4. اضغط على "Create new project"
5. انتظر حتى يكتمل إنشاء المشروع (5-10 دقائق)

### 3. إعداد قاعدة البيانات
1. اذهب إلى **SQL Editor** في القائمة الجانبية
2. اضغط على **New Query**
3. انسخ محتوى ملف `supabase-schema.sql`
4. الصق المحتوى في المحرر
5. اضغط على **Run** لتنفيذ الأوامر

### 4. إعداد Storage
1. اذهب إلى **Storage** في القائمة الجانبية
2. اضغط على **New Bucket**
3. أدخل:
   - **Name**: `product-images`
   - **Public bucket**: ✅ مفعل
4. اضغط على **Create bucket**

### 5. الحصول على المفاتيح
1. اذهب إلى **Settings** > **API**
2. انسخ:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **anon public**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 6. إعداد ملف .env
1. في مجلد المشروع، أنشئ ملف `.env`
2. أضف المحتوى التالي:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 7. تشغيل المشروع
```bash
npm install
npm run dev
```

## 🔧 إعدادات إضافية

### إعداد Authentication
1. اذهب إلى **Authentication** > **Settings**
2. في **Site URL** أضف: `http://localhost:5173`
3. في **Redirect URLs** أضف: `http://localhost:5173/**`

### إعداد Email Templates (اختياري)
1. اذهب إلى **Authentication** > **Email Templates**
2. عدل قوالب البريد الإلكتروني حسب الحاجة

### إعداد RLS Policies
- تم إنشاء جميع السياسات المطلوبة في ملف `supabase-schema.sql`
- يمكنك تعديلها من **Authentication** > **Policies**

## 📊 مراقبة المشروع

### Dashboard
- **Database**: مراقبة قاعدة البيانات
- **Logs**: سجلات النظام
- **API**: مراقبة طلبات API
- **Storage**: مراقبة الملفات المخزنة

### Analytics
- **Usage**: استخدام المشروع
- **Performance**: أداء النظام
- **Errors**: الأخطاء والاستثناءات

## 🔒 الأمان

### Row Level Security (RLS)
- جميع الجداول محمية بـ RLS
- المستخدمون العاديون يمكنهم فقط قراءة المنتجات النشطة
- المديرون يمكنهم إدارة جميع البيانات

### API Keys
- استخدم فقط `anon key` في Frontend
- احتفظ بـ `service_role key` للمشرفين فقط
- لا تشارك المفاتيح علناً

## 🚨 استكشاف الأخطاء

### مشاكل شائعة
1. **خطأ في الاتصال**:
   - تأكد من صحة URL و Key
   - تحقق من إعدادات الشبكة

2. **خطأ في الصلاحيات**:
   - تحقق من RLS Policies
   - تأكد من تسجيل دخول المستخدم

3. **خطأ في رفع الصور**:
   - تحقق من وجود bucket `product-images`
   - تأكد من إعدادات Storage Policies

### الحصول على المساعدة
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)
- [GitHub Issues](https://github.com/supabase/supabase/issues)

## 📈 التطوير المستقبلي

### ميزات يمكن إضافتها
- **Real-time Updates**: تحديثات فورية للمنتجات
- **Push Notifications**: إشعارات للمستخدمين
- **Advanced Analytics**: تحليلات متقدمة
- **Multi-language Support**: دعم لغات متعددة
- **Payment Integration**: تكامل مع بوابات الدفع

### تحسينات الأداء
- **Caching**: تخزين مؤقت للبيانات
- **CDN**: شبكة توصيل المحتوى
- **Database Optimization**: تحسين قاعدة البيانات
- **Image Optimization**: تحسين الصور

---

**🎉 تهانينا! لقد نجحت في إعداد Supabase لمتجر نور الشمس!**
