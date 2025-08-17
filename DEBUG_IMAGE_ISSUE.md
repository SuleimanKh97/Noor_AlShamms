# 🔍 دليل تشخيص مشكلة عدم ظهور الصور - Noor Al-Shams Store

## 🚨 **المشكلة:**
```
الصورة لا تظهر في المتجر وتظهر الصورة الافتراضية /royal-study-logo.png
```

## 🔧 **خطوات التشخيص:**

### **1️⃣ تحقق من وحدة التحكم (Console):**

#### **أولاً: تحقق من بيانات المنتج في المتجر**
افتح وحدة التحكم في المتصفح وابحث عن:
```
🔍 Product data: { ... }
🔍 product.image_url: [URL أو undefined]
🔍 product.imageUrl: [URL أو undefined]
🔍 product.images: [array أو undefined]
```

#### **ثانياً: تحقق من حفظ المنتج**
عند إضافة منتج جديد، تحقق من:
```
🔍 Saving product with formData: { ... }
🔍 Product created: { ... }
```

#### **ثالثاً: تحقق من جلب البيانات**
تحقق من:
```
🔍 Products loaded: [array]
🔍 Featured products loaded: [array]
🔍 New products loaded: [array]
```

### **2️⃣ تحقق من قاعدة البيانات:**

#### **أولاً: تحقق من جدول `products`**
```sql
SELECT id, name, name_arabic, image_url, is_featured, is_new_product 
FROM products 
ORDER BY created_at DESC 
LIMIT 5;
```

#### **ثانياً: تحقق من جدول `product_images`**
```sql
SELECT * FROM product_images 
ORDER BY created_at DESC 
LIMIT 5;
```

### **3️⃣ تحقق من ملف `.env`:**
تأكد من وجود المفاتيح الصحيحة:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### **4️⃣ تحقق من Supabase Storage:**
- انتقل إلى Supabase Dashboard
- اذهب إلى Storage
- تحقق من وجود bucket `product-images`
- تحقق من وجود الصور المرفوعة

## 🔧 **الحلول المحتملة:**

### **الحل 1: إصلاح جلب البيانات**
إذا كانت البيانات لا تحتوي على `image_url`:

```javascript
// في supabase.js - تأكد من أن getAll يجلب العلاقات
const { data, error, count } = await query
  .range(from, to)
  .select(`
    *,
    category:categories(*),
    brand:brands(*),
    images:product_images(*)
  `, { count: 'exact' })
```

### **الحل 2: إصلاح حفظ البيانات**
إذا كانت `image_url` لا تُحفظ:

```javascript
// في ProductsManagement.jsx - تأكد من أن formData يحتوي على image_url
const formData = {
  name: 'Product Name',
  name_arabic: 'اسم المنتج',
  image_url: 'https://...', // تأكد من وجود هذا الحقل
  // ... باقي البيانات
}
```

### **الحل 3: إصلاح عرض الصور**
إذا كانت البيانات موجودة لكن الصور لا تظهر:

```javascript
// في App.jsx - تحقق من دالة getProductImage
const getProductImage = () => {
  console.log('🔍 Product data:', product)
  
  if (product.image_url) {
    return product.image_url
  }
  // ... باقي الشروط
}
```

## 📋 **قائمة التحقق:**

- [ ] البيانات تُحفظ في قاعدة البيانات
- [ ] البيانات تُجلب من قاعدة البيانات
- [ ] العلاقات تُجلب بشكل صحيح
- [ ] الصور موجودة في Supabase Storage
- [ ] روابط الصور صحيحة
- [ ] لا توجد أخطاء في وحدة التحكم

## 🎯 **النتيجة المتوقعة:**

بعد التشخيص، يجب أن تظهر:
```
✅ Using product.image_url: https://xnacfevdkjbiqcejbqqh.supabase.co/storage/v1/object/public/product-images/...
```

بدلاً من:
```
❌ No image found, using default
```

## 🚀 **الخطوات التالية:**

1. **قم بتشغيل النظام** وافتح وحدة التحكم
2. **أضف منتج جديد** مع صورة
3. **تحقق من وحدة التحكم** للحصول على رسائل التشخيص
4. **شارك النتائج** معي لمساعدتك في حل المشكلة

**🎯 هدفنا: جعل الصور تظهر بشكل صحيح في المتجر!**
