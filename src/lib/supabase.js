import { createClient } from '@supabase/supabase-js'

// إعدادات Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// التحقق من وجود المفاتيح
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ خطأ: مفاتيح Supabase مفقودة!')
  console.error('تأكد من وجود ملف .env مع المفاتيح الصحيحة')
  throw new Error('مفاتيح Supabase مطلوبة')
}

// إنشاء عميل Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// دوال مساعدة للتعامل مع Supabase
export const supabaseService = {
  // إدارة المستخدمين
  auth: {
    signUp: async (email, password, userData = {}) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData
        }
      })
      return { data, error }
    },

    signIn: async (email, password) => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      return { data, error }
    },

    signOut: async () => {
      const { error } = await supabase.auth.signOut()
      return { error }
    },

    getCurrentUser: async () => {
      const { data: { user }, error } = await supabase.auth.getUser()
      return { user, error }
    },

    onAuthStateChange: (callback) => {
      return supabase.auth.onAuthStateChange(callback)
    }
  },

  // إدارة المنتجات
  products: {
    getAll: async (page = 1, limit = 12, search = '', categoryId = null, brandId = null) => {
      let query = supabase
        .from('products')
        .select(`
          *,
          category:categories(*),
          brand:brands(*),
          images:product_images(*)
        `)
        .order('created_at', { ascending: false })

      if (search) {
        query = query.or(`name.ilike.%${search}%,name_arabic.ilike.%${search}%`)
      }

      if (categoryId) {
        query = query.eq('category_id', categoryId)
      }

      if (brandId) {
        query = query.eq('brand_id', brandId)
      }

      const from = (page - 1) * limit
      const to = from + limit - 1

      const { data, error, count } = await query
        .range(from, to)
        .select(`
          *,
          category:categories(*),
          brand:brands(*),
          images:product_images(*)
        `, { count: 'exact' })

      return {
        items: data || [],
        totalPages: Math.ceil((count || 0) / limit),
        totalItems: count || 0,
        error
      }
    },

    getById: async (id) => {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(*),
          brand:brands(*),
          images:product_images(*)
        `)
        .eq('id', id)
        .single()

      return { data, error }
    },

    getFeatured: async () => {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(*),
          brand:brands(*),
          images:product_images(*)
        `)
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(8)

      return { data, error }
    },

    getNewProducts: async () => {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(*),
          brand:brands(*),
          images:product_images(*)
        `)
        .eq('is_new_product', true)
        .order('created_at', { ascending: false })
        .limit(8)

      return { data, error }
    },

    getLowStock: async () => {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(*),
          brand:brands(*),
          images:product_images(*)
        `)
        .lte('stock_quantity', 'min_stock_quantity')
        .order('stock_quantity', { ascending: true })

      return { data, error }
    },

    create: async (productData) => {
      const { data, error } = await supabase
        .from('products')
        .insert(productData)
        .select()
        .single()

      return { data, error }
    },

    update: async (id, productData) => {
      const { data, error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', id)
        .select()
        .single()

      return { data, error }
    },

    delete: async (id) => {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)

      return { error }
    },

    updateStock: async (id, stockQuantity) => {
      const { data, error } = await supabase
        .from('products')
        .update({ stock_quantity: stockQuantity })
        .eq('id', id)
        .select()
        .single()

      return { data, error }
    },

    updateMinStock: async (id, minStockQuantity) => {
      const { data, error } = await supabase
        .from('products')
        .update({ min_stock_quantity: minStockQuantity })
        .eq('id', id)
        .select()
        .single()

      return { data, error }
    }
  },

  // إدارة التصنيفات
  categories: {
    getAll: async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name_arabic', { ascending: true })

      return { data, error }
    },

    getById: async (id) => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('id', id)
        .single()

      return { data, error }
    },

    create: async (categoryData) => {
      const { data, error } = await supabase
        .from('categories')
        .insert(categoryData)
        .select()
        .single()

      return { data, error }
    },

    update: async (id, categoryData) => {
      const { data, error } = await supabase
        .from('categories')
        .update(categoryData)
        .eq('id', id)
        .select()
        .single()

      return { data, error }
    },

    delete: async (id) => {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)

      return { error }
    }
  },

  // إدارة العلامات التجارية
  brands: {
    getAll: async () => {
      const { data, error } = await supabase
        .from('brands')
        .select('*')
        .order('name_arabic', { ascending: true })

      return { data, error }
    },

    getById: async (id) => {
      const { data, error } = await supabase
        .from('brands')
        .select('*')
        .eq('id', id)
        .single()

      return { data, error }
    },

    create: async (brandData) => {
      const { data, error } = await supabase
        .from('brands')
        .insert(brandData)
        .select()
        .single()

      return { data, error }
    },

    update: async (id, brandData) => {
      const { data, error } = await supabase
        .from('brands')
        .update(brandData)
        .eq('id', id)
        .select()
        .single()

      return { data, error }
    },

    delete: async (id) => {
      const { error } = await supabase
        .from('brands')
        .delete()
        .eq('id', id)

      return { error }
    }
  },

  // إدارة الموردين
  suppliers: {
    getAll: async () => {
      const { data, error } = await supabase
        .from('suppliers')
        .select('*')
        .order('name_arabic', { ascending: true })

      return { data, error }
    },

    getById: async (id) => {
      const { data, error } = await supabase
        .from('suppliers')
        .select('*')
        .eq('id', id)
        .single()

      return { data, error }
    },

    create: async (supplierData) => {
      const { data, error } = await supabase
        .from('suppliers')
        .insert(supplierData)
        .select()
        .single()

      return { data, error }
    },

    update: async (id, supplierData) => {
      const { data, error } = await supabase
        .from('suppliers')
        .update(supplierData)
        .eq('id', id)
        .select()
        .single()

      return { data, error }
    },

    delete: async (id) => {
      const { error } = await supabase
        .from('suppliers')
        .delete()
        .eq('id', id)

      return { error }
    }
  },

  // إدارة الطلبات
  orders: {
    getAll: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          product:products(*)
        `)
        .order('created_at', { ascending: false })

      return { data, error }
    },

    getById: async (id) => {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          product:products(*)
        `)
        .eq('id', id)
        .single()

      return { data, error }
    },

    create: async (orderData) => {
      const { data, error } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single()

      return { data, error }
    },

    update: async (id, orderData) => {
      const { data, error } = await supabase
        .from('orders')
        .update(orderData)
        .eq('id', id)
        .select()
        .single()

      return { data, error }
    },

    delete: async (id) => {
      const { error } = await supabase
        .from('orders')
        .delete()
        .eq('id', id)

      return { error }
    }
  },

  // إدارة الأرباح
  profits: {
    getStats: async (period = 'daily') => {
      const { data, error } = await supabase
        .from('profit_stats')
        .select('*')
        .eq('period', period)
        .order('date', { ascending: false })

      return { data, error }
    }
  },

  // رفع الصور
  storage: {
    uploadImage: async (file, path) => {
      const { data, error } = await supabase.storage
        .from('product-images')
        .upload(path, file, {
          cacheControl: '3600',
          upsert: false
        })

      if (error) return { error }

      const { data: urlData } = supabase.storage
        .from('product-images')
        .getPublicUrl(path)

      return { data: urlData.publicUrl, error: null }
    },

    deleteImage: async (path) => {
      const { error } = await supabase.storage
        .from('product-images')
        .remove([path])

      return { error }
    }
  }
}

export default supabaseService
