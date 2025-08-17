// API Service for Noor Al-Shams Store
// This service handles all API calls using Supabase

import supabaseService from './supabase.js'

// Helper function to handle API responses
function handleResponse(data, error) {
  if (error) {
    console.error('API call failed:', error)
    throw error
  }
  // تأكد من أن البيانات صحيحة
  if (data === null || data === undefined) {
    return []
  }
  return data
}

// Helper function to check if user is admin
async function isAdmin() {
  try {
    const { user } = await supabaseService.auth.getCurrentUser()
    
    if (!user) return false
    
    // التحقق من الصلاحيات في عدة أماكن
    let userRole = null
    
    // 1. فحص user_metadata
    if (user.user_metadata && typeof user.user_metadata === 'object') {
      userRole = user.user_metadata.role
    }
    
    // 2. فحص app_metadata
    if (!userRole && user.app_metadata && typeof user.app_metadata === 'object') {
      userRole = user.app_metadata.role
    }
    
    // 3. فحص raw_user_meta_data (إذا كان string)
    if (!userRole && user.raw_user_meta_data) {
      try {
        const parsed = typeof user.raw_user_meta_data === 'string' 
          ? JSON.parse(user.raw_user_meta_data) 
          : user.raw_user_meta_data
        userRole = parsed.role
        console.log('✅ تم العثور على الدور في raw_user_meta_data:', parsed)
      } catch (e) {
        console.log('خطأ في تحليل raw_user_meta_data:', e)
      }
    }
    
    // 4. فحص raw_app_meta_data (إذا كان string)
    if (!userRole && user.raw_app_meta_data) {
      try {
        const parsed = typeof user.raw_app_meta_data === 'string' 
          ? JSON.parse(user.raw_app_meta_data) 
          : user.raw_app_meta_data
        userRole = parsed.role
      } catch (e) {
        console.log('خطأ في تحليل raw_app_meta_data:', e)
      }
    }
    
    // 5. فحص من جدول الأدوار إذا لم نجد الدور
    if (!userRole) {
      try {
        const { data: roleData } = await supabaseService.supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id)
          .single()
        
        if (roleData) {
          userRole = roleData.role
        }
      } catch (e) {
        console.log('خطأ في قراءة جدول الأدوار:', e)
      }
    }
    
    console.log('🔍 فحص صلاحيات المدير:', {
      user: user.email,
      user_metadata: user.user_metadata,
      app_metadata: user.app_metadata,
      raw_user_meta_data: user.raw_user_meta_data,
      raw_app_meta_data: user.raw_app_meta_data,
      detected_role: userRole,
      user_object: user
    })
    
    // فحص إضافي للبيانات
    if (user.raw_user_meta_data) {
      try {
        const parsed = typeof user.raw_user_meta_data === 'string' 
          ? JSON.parse(user.raw_user_meta_data) 
          : user.raw_user_meta_data
        console.log('🔍 تحليل raw_user_meta_data:', parsed)
        console.log('🔍 الدور الموجود:', parsed.role)
      } catch (e) {
        console.log('❌ خطأ في تحليل البيانات:', e)
      }
    }
    
    return userRole === 'Manager' || userRole === 'admin' || userRole === 'Admin'
  } catch (error) {
    console.error('Error checking admin status:', error)
    return false
  }
}

class ApiService {
  constructor() {
    this.supabase = supabaseService
  }

  // Authentication Methods
  async login(email, password) {
    const { data, error } = await this.supabase.auth.signIn(email, password)
    if (error) throw error
    
    // Store user data in localStorage for compatibility
    if (data.user) {
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('token', data.session?.access_token)
    }
    
    return data
  }

  async logout() {
    try {
      const { error } = await this.supabase.auth.signOut()
      if (error) throw error
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }

  getCurrentUser() {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  }

  isAuthenticated() {
    return !!localStorage.getItem('token')
  }

  async isAdmin() {
    return await isAdmin()
  }

  // Upload image method
  async uploadImage(file) {
    const fileName = `${Date.now()}-${file.name}`
    const { data, error } = await this.supabase.storage.uploadImage(file, fileName)
    return handleResponse(data, error)
  }

  // Product Methods
  async getProducts(page = 1, pageSize = 12, searchTerm = '', categoryId = null, brandId = null) {
    const { items, totalPages, totalItems, error } = await this.supabase.products.getAll(
      page, pageSize, searchTerm, categoryId, brandId
    )
    return handleResponse({ items, totalPages, totalItems }, error)
  }

  async getProduct(id) {
    const { data, error } = await this.supabase.products.getById(id)
    return handleResponse(data, error)
  }

  async getFeaturedProducts() {
    const { data, error } = await this.supabase.products.getFeatured()
    return handleResponse(data, error)
  }

  async getNewProducts() {
    const { data, error } = await this.supabase.products.getNewProducts()
    return handleResponse(data, error)
  }

  async getProductsByCategory(categoryId) {
    const { items, error } = await this.supabase.products.getAll(1, 100, '', categoryId, null)
    return handleResponse(items, error)
  }

  async getProductsByBrand(brandId) {
    const { items, error } = await this.supabase.products.getAll(1, 100, '', null, brandId)
    return handleResponse(items, error)
  }

  async getLowStockProducts() {
    const { data, error } = await this.supabase.products.getLowStock()
    return handleResponse(data, error)
  }

  // Category Methods
  async getCategories() {
    const { data, error } = await this.supabase.categories.getAll()
    return handleResponse(data, error)
  }

  async getCategory(id) {
    const { data, error } = await this.supabase.categories.getById(id)
    return handleResponse(data, error)
  }

  // Brand Methods
  async getBrands() {
    const { data, error } = await this.supabase.brands.getAll()
    return handleResponse(data, error)
  }

  async getBrand(id) {
    const { data, error } = await this.supabase.brands.getById(id)
    return handleResponse(data, error)
  }

  // Supplier Methods
  async getSuppliers() {
    const { data, error } = await this.supabase.suppliers.getAll()
    return handleResponse(data, error)
  }

  async getSupplier(id) {
    const { data, error } = await this.supabase.suppliers.getById(id)
    return handleResponse(data, error)
  }

  // Dashboard Methods
  async getDashboardStats() {
    // This would need to be implemented based on your specific requirements
    // For now, returning mock data
    return {
      totalProducts: 0,
      totalOrders: 0,
      totalRevenue: 0,
      lowStockProducts: 0
    }
  }

  async getProfitStats(period = 'daily') {
    const { data, error } = await this.supabase.profits.getStats(period)
    return handleResponse(data, error)
  }

  // Admin Methods - Products
  async createProduct(productData) {
    const { data, error } = await this.supabase.products.create(productData)
    return handleResponse(data, error)
  }

  async updateProduct(id, productData) {
    const { data, error } = await this.supabase.products.update(id, productData)
    return handleResponse(data, error)
  }

  async deleteProduct(id) {
    const { error } = await this.supabase.products.delete(id)
    return handleResponse(null, error)
  }

  async updateProductStock(id, quantity) {
    const { data, error } = await this.supabase.products.updateStock(id, quantity)
    return handleResponse(data, error)
  }

  async updateProductMinStock(id, minStock) {
    const { data, error } = await this.supabase.products.updateMinStock(id, minStock)
    return handleResponse(data, error)
  }

  // Admin Methods - Brands
  async createBrand(brandData) {
    const { data, error } = await this.supabase.brands.create(brandData)
    return handleResponse(data, error)
  }

  async updateBrand(id, brandData) {
    const { data, error } = await this.supabase.brands.update(id, brandData)
    return handleResponse(data, error)
  }

  async deleteBrand(id) {
    const { error } = await this.supabase.brands.delete(id)
    return handleResponse(null, error)
  }

  // Admin Methods - Categories
  async createCategory(categoryData) {
    const { data, error } = await this.supabase.categories.create(categoryData)
    return handleResponse(data, error)
  }

  async updateCategory(id, categoryData) {
    const { data, error } = await this.supabase.categories.update(id, categoryData)
    return handleResponse(data, error)
  }

  async deleteCategory(id) {
    const { error } = await this.supabase.categories.delete(id)
    return handleResponse(null, error)
  }

  // Admin Methods - Suppliers
  async createSupplier(supplierData) {
    const { data, error } = await this.supabase.suppliers.create(supplierData)
    return handleResponse(data, error)
  }

  async updateSupplier(id, supplierData) {
    const { data, error } = await this.supabase.suppliers.update(id, supplierData)
    return handleResponse(data, error)
  }

  async deleteSupplier(id) {
    const { error } = await this.supabase.suppliers.delete(id)
    return handleResponse(null, error)
  }

  // Admin Methods - Orders
  async createOrder(orderData) {
    const { data, error } = await this.supabase.orders.create(orderData)
    return handleResponse(data, error)
  }

  async updateOrder(id, orderData) {
    const { data, error } = await this.supabase.orders.update(id, orderData)
    return handleResponse(data, error)
  }

  async deleteOrder(id) {
    const { error } = await this.supabase.orders.delete(id)
    return handleResponse(null, error)
  }

  async getOrders(page = 1, pageSize = 20) {
    const { data, error } = await this.supabase.orders.getAll()
    return handleResponse(data, error)
  }

  // WhatsApp Integration
  async createWhatsAppOrder(productId, customerData) {
    // Create order in database
    const orderData = {
      product_id: productId,
      customer_name: customerData.name,
      customer_phone: customerData.phone,
      customer_email: customerData.email,
      status: 'pending',
      order_date: new Date().toISOString()
    }
    
    const { data, error } = await this.supabase.orders.create(orderData)
    return handleResponse(data, error)
  }

  async getWhatsAppUrl(productId, customerData) {
    // Generate WhatsApp URL
    const product = await this.getProduct(productId)
    const message = `مرحباً، أريد طلب المنتج التالي:
    
اسم المنتج: ${product.nameArabic || product.name}
السعر: ${product.price} د.أ

معلومات العميل:
الاسم: ${customerData.name}
الهاتف: ${customerData.phone}
البريد الإلكتروني: ${customerData.email}

شكراً لكم!`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/962785462983?text=${encodedMessage}`
    
    return { whatsappUrl }
  }

  async registerCustomer(registerData) {
    const { data, error } = await this.supabase.auth.signUp(
      registerData.email,
      registerData.password,
      {
        data: {
          name: `${registerData.firstName} ${registerData.lastName}`,
          phone: registerData.phoneNumber,
          role: 'customer',
          username: registerData.username,
          dateOfBirth: registerData.dateOfBirth,
          gender: registerData.gender,
          address: registerData.address
        }
      }
    )
    
    if (error) {
      throw error
    }
    
    // إرجاع البيانات بالشكل المتوقع
    return {
      user: data.user,
      token: data.session?.access_token,
      session: data.session
    }
  }
}

// Create and export a singleton instance
export default new ApiService()

