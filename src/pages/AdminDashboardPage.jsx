import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  ArrowLeft, 
  LogOut, 
  Package, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Plus,
  Settings,
  BarChart3,
  FileText
} from 'lucide-react'
import { showSuccess, showError } from '@/lib/sweetAlert.js'
import apiService from '@/lib/api.js'

export default function AdminDashboardPage({ onBack, onLogout, currentUser }) {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalBrands: 0,
    totalSuppliers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStockProducts: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardStats()
  }, [])

  const loadDashboardStats = async () => {
    try {
      // تحميل الإحصائيات من قاعدة البيانات
      const [products, categories, brands, suppliers, orders] = await Promise.all([
        apiService.getProducts(),
        apiService.getCategories(),
        apiService.getBrands(),
        apiService.getSuppliers(),
        apiService.getOrders()
      ])

      // حساب الإحصائيات
      const totalProducts = products?.length || 0
      const totalCategories = categories?.length || 0
      const totalBrands = brands?.length || 0
      const totalSuppliers = suppliers?.length || 0
      const totalOrders = orders?.length || 0
      
      // حساب الإيرادات (مجموع أسعار الطلبات)
      const totalRevenue = orders?.reduce((sum, order) => {
        const product = products?.find(p => p.id === order.product_id)
        return sum + (product?.price || 0)
      }, 0) || 0

      // حساب المنتجات منخفضة المخزون
      const lowStockProducts = products?.filter(product => 
        product.stock_quantity <= product.min_stock_quantity
      ).length || 0

      setStats({
        totalProducts,
        totalCategories,
        totalBrands,
        totalSuppliers,
        totalOrders,
        totalRevenue: totalRevenue.toFixed(2),
        lowStockProducts
      })
    } catch (error) {
      console.error('Error loading dashboard stats:', error)
      // إعداد إحصائيات افتراضية في حالة الخطأ
      setStats({
        totalProducts: 0,
        totalCategories: 0,
        totalBrands: 0,
        totalSuppliers: 0,
        totalOrders: 0,
        totalRevenue: '0.00',
        lowStockProducts: 0
      })
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await apiService.logout()
      showSuccess('تم تسجيل الخروج بنجاح')
      onLogout()
    } catch (error) {
      console.error('Logout error:', error)
      showError('خطأ في تسجيل الخروج')
    }
  }

  const adminMenuItems = [
    {
      title: 'إدارة المنتجات',
      description: 'إضافة، تعديل، وحذف المنتجات',
      icon: Package,
      color: 'from-blue-500 to-blue-600',
      action: () => window.location.href = '/admin/products'
    },
    {
      title: 'إدارة التصنيفات',
      description: 'إدارة تصنيفات المنتجات',
      icon: FileText,
      color: 'from-purple-500 to-purple-600',
      action: () => window.location.href = '/admin/categories'
    },
    {
      title: 'إدارة العلامات التجارية',
      description: 'إدارة العلامات التجارية',
      icon: BarChart3,
      color: 'from-indigo-500 to-indigo-600',
      action: () => window.location.href = '/admin/brands'
    },
    {
      title: 'إدارة الموردين',
      description: 'إدارة موردي المنتجات',
      icon: Users,
      color: 'from-teal-500 to-teal-600',
      action: () => window.location.href = '/admin/suppliers'
    },
    {
      title: 'إدارة الطلبات',
      description: 'عرض وإدارة طلبات العملاء',
      icon: ShoppingCart,
      color: 'from-green-500 to-green-600',
      action: () => window.location.href = '/admin/orders'
    },
    {
      title: 'التقارير والأرباح',
      description: 'عرض تقارير المبيعات والأرباح',
      icon: DollarSign,
      color: 'from-yellow-500 to-yellow-600',
      action: () => window.location.href = '/admin/reports'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 to-yellow-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Button
                onClick={onBack}
                variant="ghost"
                className="text-white hover:bg-yellow-700 rounded-xl"
              >
                <ArrowLeft className="h-5 w-5 ml-2" />
                العودة للرئيسية
              </Button>
              <div>
                <h1 className="text-2xl font-bold">لوحة تحكم المدير</h1>
                <p className="text-yellow-100">مرحباً بك، {currentUser?.email}</p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="text-white hover:bg-yellow-700 rounded-xl"
            >
              <LogOut className="h-5 w-5 ml-2" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المنتجات</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {loading ? '...' : stats.totalProducts}
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي التصنيفات</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {loading ? '...' : stats.totalCategories}
                  </p>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الطلبات</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {loading ? '...' : stats.totalOrders}
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <ShoppingCart className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الإيرادات</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {loading ? '...' : `${stats.totalRevenue} د.أ`}
                  </p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-full">
                  <DollarSign className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Admin Menu */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminMenuItems.map((item, index) => (
            <Card 
              key={index} 
              className="glass-card hover-lift cursor-pointer transition-all duration-300"
              onClick={item.action}
            >
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className={`p-3 bg-gradient-to-r ${item.color} rounded-full`}>
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="h-5 w-5 ml-2" />
                إجراءات سريعة
              </CardTitle>
              <CardDescription>
                الوصول السريع للوظائف الأكثر استخداماً
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Button 
                  className="neumorphism text-black hover:bg-yellow-500"
                  onClick={() => window.location.href = '/admin/products'}
                >
                  <Plus className="h-4 w-4 ml-2" />
                  إدارة المنتجات
                </Button>
                <Button 
                  variant="outline"
                  className="neumorphism text-black hover:bg-yellow-500"
                  onClick={() => window.location.href = '/admin/categories'}
                >
                  <FileText className="h-4 w-4 ml-2" />
                  إدارة التصنيفات
                </Button>
                <Button 
                  variant="outline"
                  className="neumorphism text-black hover:bg-yellow-500"
                  onClick={() => window.location.href = '/admin/orders'}
                >
                  <ShoppingCart className="h-4 w-4 ml-2" />
                  عرض الطلبات
                </Button>
                <Button 
                  variant="outline"
                  className="neumorphism text-black hover:bg-yellow-500"
                  onClick={() => window.location.href = '/admin/brands'}
                >
                  <BarChart3 className="h-4 w-4 ml-2" />
                  إدارة العلامات التجارية
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
