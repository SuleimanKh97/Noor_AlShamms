import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Book, 
  Users, 
  MessageCircle, 
  TrendingUp, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Search,
  Filter,
  Download,
  Upload,
  Settings,
  BarChart3,
  PieChart,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Phone,
  Mail,
  User,
  X
} from 'lucide-react'
import apiService from '../lib/api.js'

// Import admin components
import ProductsManagement from './admin/ProductsManagement.jsx'
import CategoriesManagement from './admin/CategoriesManagement.jsx'
import BrandsManagement from './admin/BrandsManagement.jsx'
import SuppliersManagement from './admin/SuppliersManagement.jsx'
import OrdersManagement from './admin/OrdersManagement.jsx'







// Main Admin Panel Component
export default function AdminPanel({ currentUser, onClose }) {
  const [activeTab, setActiveTab] = useState('products')
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardStats()
  }, [])

  const loadDashboardStats = async () => {
    setLoading(true)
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

      setStats({
        totalProducts,
        totalCategories,
        totalBrands,
        totalSuppliers,
        totalOrders,
        totalRevenue: totalRevenue.toFixed(2)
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
        totalRevenue: '0.00'
      })
    } finally {
      setLoading(false)
    }
  }

  // Debug: Log current user and admin status
  console.log('AdminPanel - currentUser:', currentUser);
  console.log('AdminPanel - isAdmin():', apiService.isAdmin());
  console.log('AdminPanel - user role:', currentUser?.role);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">غير مصرح بالدخول</h2>
            <p className="text-gray-600 mb-4">
              يجب تسجيل الدخول أولاً
            </p>
            <Button onClick={onClose}>العودة للصفحة الرئيسية</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Check if user has admin role using async function
  const [isUserAdmin, setIsUserAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAdminStatus = async () => {
      try {
        const adminStatus = await apiService.isAdmin();
        setIsUserAdmin(adminStatus);
        console.log('AdminPanel - Admin status:', adminStatus);
      } catch (error) {
        console.error('Error checking admin status:', error);
        setIsUserAdmin(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAdminStatus();
  }, [currentUser]);
  
  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-500 mx-auto mb-4"></div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">جاري التحقق من الصلاحيات...</h2>
            <p className="text-gray-600">يرجى الانتظار</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!isUserAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">غير مصرح بالدخول</h2>
            <p className="text-gray-600 mb-4">
              يجب أن تكون مديراً للوصول إلى لوحة التحكم
            </p>
            <p className="text-sm text-gray-500 mb-4">
              دورك الحالي: {currentUser.role || 'غير محدد'}
            </p>
            <Button onClick={onClose}>العودة للصفحة الرئيسية</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="p-2 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl shadow-lg ml-3">
                <img 
                  src="/royal-study-logo.png" 
                  alt="نور الشمس Logo" 
                  className="h-8 w-8 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <Settings className="h-8 w-8 text-black hidden" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
                <p className="text-sm text-gray-600">إدارة متجر نور الشمس</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                مرحباً، <span className="font-medium">{currentUser.firstName}</span>
              </div>
              <Button variant="outline" onClick={onClose}>
                <X className="h-4 w-4 ml-1" />
                العودة للموقع
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                  <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="products">المنتجات</TabsTrigger>
          <TabsTrigger value="categories">التصنيفات</TabsTrigger>
          <TabsTrigger value="brands">العلامات التجارية</TabsTrigger>
          <TabsTrigger value="suppliers">الموردين</TabsTrigger>
          <TabsTrigger value="orders">الطلبات</TabsTrigger>
        </TabsList>

          <TabsContent value="products" className="space-y-6">
            <ProductsManagement />
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <CategoriesManagement />
          </TabsContent>

          <TabsContent value="brands" className="space-y-6">
            <BrandsManagement />
          </TabsContent>

          <TabsContent value="suppliers" className="space-y-6">
            <SuppliersManagement />
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <OrdersManagement />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

