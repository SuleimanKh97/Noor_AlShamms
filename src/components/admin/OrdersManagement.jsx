import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { 
  Edit, 
  Trash2, 
  Eye,
  Search,
  Save,
  Phone,
  Mail,
  User,
  Package,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Truck
} from 'lucide-react'
import apiService from '../../lib/api.js'
import { showError, showDeleteConfirm } from '../../lib/sweetAlert.js'

export default function OrdersManagement() {
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [formData, setFormData] = useState({
    status: 'Pending',
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    product_id: ''
  })

  useEffect(() => {
    loadOrders()
    loadProducts()
  }, [])

  const loadOrders = async () => {
    setLoading(true)
    try {
      const response = await apiService.getOrders()
      setOrders(response || [])
    } catch (error) {
      console.error('Error loading orders:', error)
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  const loadProducts = async () => {
    try {
      const response = await apiService.getProducts()
      setProducts(response || [])
    } catch (error) {
      console.error('Error loading products:', error)
      setProducts([])
    }
  }

  const handleUpdateStatus = async (e) => {
    e.preventDefault()
    try {
      await apiService.updateOrder(selectedOrder.id, formData)
      setShowEditDialog(false)
      setSelectedOrder(null)
      resetForm()
      loadOrders()
    } catch (error) {
      console.error('Error updating order:', error)
      showError('حدث خطأ أثناء تحديث الطلب')
    }
  }

  const handleDelete = async (orderId) => {
    const result = await showDeleteConfirm('الطلب')
    if (result.isConfirmed) {
      try {
        await apiService.deleteOrder(orderId)
        loadOrders()
      } catch (error) {
        console.error('Error deleting order:', error)
        showError('حدث خطأ أثناء حذف الطلب')
      }
    }
  }

  const handleEdit = (order) => {
    setSelectedOrder(order)
    setFormData({
      status: order.status || 'Pending',
      customer_name: order.customer_name || '',
      customer_phone: order.customer_phone || '',
      customer_email: order.customer_email || '',
      product_id: order.product_id || ''
    })
    setShowEditDialog(true)
  }

  const handleView = (order) => {
    setSelectedOrder(order)
    setShowViewDialog(true)
  }

  const resetForm = () => {
    setFormData({
      status: 'Pending',
      customer_name: '',
      customer_phone: '',
      customer_email: '',
      product_id: ''
    })
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      'Pending': { variant: 'secondary', text: 'في الانتظار', icon: Clock },
      'Processing': { variant: 'default', text: 'قيد المعالجة', icon: Clock },
      'Shipped': { variant: 'default', text: 'تم الشحن', icon: Truck },
      'Delivered': { variant: 'default', text: 'تم التوصيل', icon: CheckCircle },
      'Cancelled': { variant: 'destructive', text: 'ملغي', icon: XCircle }
    }
    
    const config = statusConfig[status] || statusConfig['Pending']
    const Icon = config.icon
    
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {config.text}
      </Badge>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getProductName = (productId) => {
    const product = Array.isArray(products) ? products.find(p => p.id === productId) : null
    return product ? (product.name_arabic || product.name) : 'منتج غير محدد'
  }

  const filteredOrders = Array.isArray(orders) ? orders.filter(order =>
    order.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer_phone?.includes(searchTerm) ||
    order.status?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : []

  const OrderForm = ({ onSubmit, onCancel, title }) => (
    <form onSubmit={onSubmit} className="space-y-4" dir="rtl">
      <div className="space-y-2">
        <Label htmlFor="status">حالة الطلب</Label>
        <Select value={formData.status} onValueChange={(value) => setFormData({...formData, status: value})}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Pending">في الانتظار</SelectItem>
            <SelectItem value="Processing">قيد المعالجة</SelectItem>
            <SelectItem value="Shipped">تم الشحن</SelectItem>
            <SelectItem value="Delivered">تم التوصيل</SelectItem>
            <SelectItem value="Cancelled">ملغي</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="customer_name">اسم العميل</Label>
        <Input
          id="customer_name"
          value={formData.customer_name}
          onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
          placeholder="أدخل اسم العميل..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="customer_phone">رقم الهاتف</Label>
        <Input
          id="customer_phone"
          value={formData.customer_phone}
          onChange={(e) => setFormData({...formData, customer_phone: e.target.value})}
          placeholder="أدخل رقم الهاتف..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="customer_email">البريد الإلكتروني</Label>
        <Input
          id="customer_email"
          type="email"
          value={formData.customer_email}
          onChange={(e) => setFormData({...formData, customer_email: e.target.value})}
          placeholder="أدخل البريد الإلكتروني..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="product_id">المنتج</Label>
        <Select value={formData.product_id} onValueChange={(value) => setFormData({...formData, product_id: value})}>
          <SelectTrigger>
            <SelectValue placeholder="اختر المنتج" />
          </SelectTrigger>
          <SelectContent>
            {products.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name_arabic || product.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          إلغاء
        </Button>
        <Button type="submit">
          <Save className="h-4 w-4 ml-1" />
          تحديث
        </Button>
      </div>
    </form>
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 bg-gradient-to-br from-amber-50 to-amber-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-amber-400 border-t-transparent mx-auto mb-6"></div>
          <p className="text-2xl font-bold text-amber-800">🔄 جاري التحميل...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-2xl" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-center bg-gradient-to-r from-amber-200 to-amber-300 p-6 rounded-2xl shadow-xl border-2 border-amber-400">
        <div>
          <h2 className="text-4xl font-bold text-transparent bg-gradient-to-r from-black to-amber-900 bg-clip-text">📦 إدارة الطلبات</h2>
          <p className="text-2xl text-amber-800 font-medium">🛒 عرض وإدارة طلبات العملاء</p>
        </div>
        <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold px-6 py-3 rounded-xl shadow-lg text-lg">
          📊 إجمالي الطلبات: {orders.length}
        </div>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="ابحث في الطلبات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <Card key={order.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <User className="h-4 w-4 text-gray-500" />
                    <CardTitle className="text-lg">
                      {order.customer_name || 'عميل غير محدد'}
                    </CardTitle>
                  </div>
                  <CardDescription>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Package className="h-3 w-3" />
                        {getProductName(order.product_id)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(order.order_date || order.created_at)}
                      </span>
                    </div>
                  </CardDescription>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {getStatusBadge(order.status)}
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-3">
                {/* Customer Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  {order.customer_email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span className="text-blue-600">{order.customer_email}</span>
                    </div>
                  )}
                  
                  {order.customer_phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span>{order.customer_phone}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" onClick={() => handleView(order)}>
                  <Eye className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleEdit(order)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleDelete(order.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Order Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تعديل الطلب</DialogTitle>
            <DialogDescription>
              تعديل حالة الطلب ومعلومات العميل
            </DialogDescription>
          </DialogHeader>
          <OrderForm
            onSubmit={handleUpdateStatus}
            onCancel={() => {
              setShowEditDialog(false)
              setSelectedOrder(null)
              resetForm()
            }}
            title="تعديل الطلب"
          />
        </DialogContent>
      </Dialog>

      {/* View Order Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل الطلب</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4 text-right">
              {/* Customer Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-bold mb-3">معلومات العميل</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="font-bold">الاسم:</Label>
                    <p>{selectedOrder.customer_name || 'غير محدد'}</p>
                  </div>
                  {selectedOrder.customer_email && (
                    <div>
                      <Label className="font-bold">البريد الإلكتروني:</Label>
                      <p className="text-blue-600">{selectedOrder.customer_email}</p>
                    </div>
                  )}
                  {selectedOrder.customer_phone && (
                    <div>
                      <Label className="font-bold">رقم الهاتف:</Label>
                      <p>{selectedOrder.customer_phone}</p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Product Info */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold mb-3">معلومات المنتج</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="font-bold">المنتج:</Label>
                    <p>{getProductName(selectedOrder.product_id)}</p>
                  </div>
                </div>
              </div>
              
              {/* Order Details */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-bold mb-3">تفاصيل الطلب</h3>
                <div className="space-y-3">
                  <div>
                    <Label className="font-bold">تاريخ الطلب:</Label>
                    <p>{formatDate(selectedOrder.order_date || selectedOrder.created_at)}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Label className="font-bold">الحالة:</Label>
                    {getStatusBadge(selectedOrder.status)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 