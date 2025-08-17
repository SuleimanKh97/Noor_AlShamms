import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Search,
  Filter,
  Package,
  Save,
  X,
  CheckCircle,
  XCircle,
  DollarSign,
  Box,
  AlertTriangle
} from 'lucide-react'
import apiService from '../../lib/api.js'
import { showError, showWarning, showDeleteConfirm, showSuccess } from '../../lib/sweetAlert.js'

// Separate ProductForm component to prevent re-rendering issues
const ProductForm = ({ formData, handleInputChange, categories, brands, suppliers, selectedProduct, onSubmit, onCancel }) => {
  const [uploadingImage, setUploadingImage] = useState(false)
  const [imageError, setImageError] = useState('')

  const handleImageUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      setImageError('نوع الملف غير مدعوم. يرجى اختيار صورة بصيغة JPG, PNG, GIF, أو WebP')
      return
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setImageError('حجم الملف كبير جداً. الحد الأقصى 5 ميجابايت')
      return
    }

    setImageError('')
    setUploadingImage(true)

    try {
      const result = await apiService.uploadImage(file)
      console.log('Upload result:', result)
      
      const imageUrl = result.data || result
      console.log('Image URL:', imageUrl)
      
      handleInputChange('image_url', imageUrl)
      
    } catch (error) {
      console.error('Upload error:', error)
      setImageError(error.message || 'حدث خطأ أثناء رفع الصورة')
    } finally {
      setUploadingImage(false)
    }
  }

  return (
    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-2xl">
      <form onSubmit={onSubmit} className="space-y-8" dir="rtl">
        {/* معلومات المنتج الأساسية */}
        <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
          <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
            📦 معلومات المنتج الأساسية
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="name" className="text-lg font-bold text-amber-800 flex items-center">
                🏷️ الاسم (إنجليزي) *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
                className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
                placeholder="أدخل اسم المنتج بالإنجليزية..."
              />
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="name_arabic" className="text-lg font-bold text-amber-800 flex items-center">
                🏷️ الاسم (عربي) *
              </Label>
              <Input
                id="name_arabic"
                value={formData.name_arabic}
                onChange={(e) => handleInputChange('name_arabic', e.target.value)}
                required
                className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
                placeholder="أدخل اسم المنتج بالعربية..."
              />
            </div>

            <div className="space-y-3 md:col-span-2">
              <Label htmlFor="description" className="text-lg font-bold text-amber-800 flex items-center">
                📝 الوصف
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300 min-h-[100px]"
                placeholder="أدخل وصف المنتج..."
              />
            </div>
          </div>
        </div>

        {/* معلومات السعر والمخزون */}
        <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
          <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
            💰 معلومات السعر والمخزون
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <Label htmlFor="price" className="text-lg font-bold text-amber-800 flex items-center">
                💵 السعر (د.أ) *
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
                required
                className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
                placeholder="0.00"
              />
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="stock_quantity" className="text-lg font-bold text-amber-800 flex items-center">
                📦 الكمية المتوفرة *
              </Label>
              <Input
                id="stock_quantity"
                type="number"
                min="0"
                value={formData.stock_quantity}
                onChange={(e) => handleInputChange('stock_quantity', parseInt(e.target.value) || 0)}
                required
                className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
                placeholder="0"
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="min_stock_quantity" className="text-lg font-bold text-amber-800 flex items-center">
                ⚠️ الحد الأدنى للمخزون *
              </Label>
              <Input
                id="min_stock_quantity"
                type="number"
                min="0"
                value={formData.min_stock_quantity}
                onChange={(e) => handleInputChange('min_stock_quantity', parseInt(e.target.value) || 0)}
                required
                className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
                placeholder="0"
              />
            </div>
          </div>
        </div>

        {/* التصنيف والعلامة التجارية والمورد */}
        <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
          <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
            🏷️ التصنيف والعلامة التجارية والمورد
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <Label htmlFor="category_id" className="text-lg font-bold text-amber-800 flex items-center">
                📂 التصنيف
              </Label>
              <Select value={formData.category_id} onValueChange={(value) => handleInputChange('category_id', value)}>
                <SelectTrigger className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300">
                  <SelectValue placeholder="اختر التصنيف..." />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name_arabic || category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="brand_id" className="text-lg font-bold text-amber-800 flex items-center">
                🏭 العلامة التجارية
              </Label>
              <Select value={formData.brand_id} onValueChange={(value) => handleInputChange('brand_id', value)}>
                <SelectTrigger className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300">
                  <SelectValue placeholder="اختر العلامة التجارية..." />
                </SelectTrigger>
                <SelectContent>
                  {brands.map((brand) => (
                    <SelectItem key={brand.id} value={brand.id}>
                      {brand.name_arabic || brand.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label htmlFor="supplier_id" className="text-lg font-bold text-amber-800 flex items-center">
                🚚 المورد
              </Label>
              <Select value={formData.supplier_id} onValueChange={(value) => handleInputChange('supplier_id', value)}>
                <SelectTrigger className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300">
                  <SelectValue placeholder="اختر المورد..." />
                </SelectTrigger>
                <SelectContent>
                  {suppliers.map((supplier) => (
                    <SelectItem key={supplier.id} value={supplier.id}>
                      {supplier.name_arabic || supplier.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* رفع الصورة */}
        <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
          <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
            🖼️ صورة المنتج
          </h3>
          
          <div className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="imageUpload" className="text-lg font-bold text-amber-800 flex items-center">
                📸 رفع صورة جديدة
              </Label>
              <div className="flex items-center gap-4">
                <Input
                  id="imageUpload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                  className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-500 file:text-white hover:file:bg-amber-600"
                />
                {uploadingImage && (
                  <div className="flex items-center gap-2 text-amber-600">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-amber-500 border-t-transparent"></div>
                    <span>جاري الرفع...</span>
                  </div>
                )}
              </div>
              {imageError && (
                <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">{imageError}</p>
              )}
              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                📋 الصيغ المدعومة: JPG, PNG, GIF, WebP | الحد الأقصى: 5 ميجابايت
              </p>
            </div>

            {/* رابط الصورة اليدوي */}
            <div className="space-y-3">
              <Label htmlFor="image_url" className="text-lg font-bold text-amber-800 flex items-center">
                🔗 رابط الصورة
              </Label>
              <Input
                id="image_url"
                value={formData.image_url}
                onChange={(e) => handleInputChange('image_url', e.target.value)}
                className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
                placeholder="أدخل رابط صورة المنتج..."
              />
            </div>

            {/* عرض الصورة الحالية */}
            {formData.image_url && (
              <div className="space-y-3">
                <Label className="text-lg font-bold text-amber-800">
                  🖼️ الصورة الحالية
                </Label>
                <div className="relative w-32 h-32">
                  <img
                    src={formData.image_url}
                    alt="صورة المنتج"
                    className="w-full h-full object-cover rounded-lg border-2 border-amber-300"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      const errorDiv = e.target.nextElementSibling
                      if (errorDiv) {
                        errorDiv.style.display = 'flex'
                      }
                    }}
                  />
                  <div 
                    className="w-full h-full bg-gray-200 rounded-lg border-2 border-amber-300 flex items-center justify-center text-gray-500"
                    style={{ display: 'none' }}
                  >
                    <div className="text-center">
                      <div className="text-red-500 mb-1">⚠️</div>
                      <span className="text-sm">خطأ في تحميل الصورة</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* خيارات المنتج */}
        <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
          <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
            ⚙️ خيارات المنتج
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Switch
                id="is_featured"
                checked={formData.is_featured}
                onCheckedChange={(checked) => handleInputChange('is_featured', checked)}
              />
              <Label htmlFor="is_featured" className="text-lg font-bold text-amber-800">
                ⭐ منتج مميز
              </Label>
            </div>
            
            <div className="flex items-center space-x-4 space-x-reverse">
              <Switch
                id="is_new_product"
                checked={formData.is_new_product}
                onCheckedChange={(checked) => handleInputChange('is_new_product', checked)}
              />
              <Label htmlFor="is_new_product" className="text-lg font-bold text-amber-800">
                🆕 منتج جديد
              </Label>
            </div>

            <div className="flex items-center space-x-4 space-x-reverse">
              <Switch
                id="is_active"
                checked={formData.is_active}
                onCheckedChange={(checked) => handleInputChange('is_active', checked)}
              />
              <Label htmlFor="is_active" className="text-lg font-bold text-amber-800">
                ✅ منتج نشط
              </Label>
            </div>
          </div>
        </div>

        {/* أزرار التحكم */}
        <div className="flex gap-6 pt-8 justify-center">
          <Button 
            type="button" 
            variant="outline" 
            onClick={onCancel}
            className="px-8 py-4 text-lg font-bold bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white border-2 border-red-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            ❌ إلغاء
          </Button>
          <Button 
            type="submit"
            className="px-8 py-4 text-lg font-bold bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white border-2 border-green-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Save className="h-5 w-5 ml-2" />
            {selectedProduct ? '✅ تحديث المنتج' : '➕ إضافة المنتج'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default function ProductsManagement() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    name_arabic: '',
    description: '',
    price: 0,
    stock_quantity: 0,
    min_stock_quantity: 0,
    category_id: '',
    brand_id: '',
    supplier_id: '',
          image_url: '',
    is_featured: false,
    is_new_product: false,
    is_active: true
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [productsRes, categoriesRes, brandsRes, suppliersRes] = await Promise.all([
        apiService.getProducts(),
        apiService.getCategories(),
        apiService.getBrands(),
        apiService.getSuppliers()
      ])
      
      // تأكد من أن productsRes يحتوي على items
      const products = productsRes?.items || productsRes || []
      setProducts(products)
      setCategories(categoriesRes || [])
      setBrands(brandsRes || [])
      setSuppliers(suppliersRes || [])
    } catch (error) {
      console.error('Error loading data:', error)
      // إعداد مصفوفات فارغة في حالة الخطأ
      setProducts([])
      setCategories([])
      setBrands([])
      setSuppliers([])
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (selectedProduct) {
        // Update existing product
        await apiService.updateProduct(selectedProduct.id, formData)
        showSuccess('تم تحديث المنتج بنجاح!')
      } else {
        // Create new product
        await apiService.createProduct(formData)
        showSuccess('تم إضافة المنتج بنجاح!')
      }
      
      setShowAddDialog(false)
      setShowEditDialog(false)
      setSelectedProduct(null)
      resetForm()
      loadData()
    } catch (error) {
      console.error('Error saving product:', error)
      showError('حدث خطأ أثناء حفظ المنتج')
    }
  }

  const handleDelete = async (productId) => {
    const result = await showDeleteConfirm('المنتج')
    if (result.isConfirmed) {
      try {
        await apiService.deleteProduct(productId)
        showSuccess('تم حذف المنتج بنجاح!')
        loadData()
      } catch (error) {
        console.error('Error deleting product:', error)
        showError('حدث خطأ أثناء حذف المنتج')
      }
    }
  }

  const handleEdit = (product) => {
    setSelectedProduct(product)
    setFormData({
      name: product.name || '',
      name_arabic: product.name_arabic || '',
      description: product.description || '',
      price: product.price || 0,
      stock_quantity: product.stock_quantity || 0,
      min_stock_quantity: product.min_stock_quantity || 0,
      category_id: product.category_id || '',
      brand_id: product.brand_id || '',
      supplier_id: product.supplier_id || '',
      image_url: product.image_url || '',
      is_featured: product.is_featured || false,
      is_new_product: product.is_new_product || false,
      is_active: product.is_active !== false
    })
    setShowEditDialog(true)
  }

  const handleView = (product) => {
    setSelectedProduct(product)
    setShowViewDialog(true)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      name_arabic: '',
      description: '',
      price: 0,
      stock_quantity: 0,
      min_stock_quantity: 0,
      category_id: '',
      brand_id: '',
      supplier_id: '',
      image_url: '',
      is_featured: false,
      is_new_product: false,
      is_active: true
    })
  }

  const filteredProducts = Array.isArray(products) ? products.filter(product =>
    product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.name_arabic?.includes(searchTerm) ||
    product.description?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : []

  const getCategoryName = (categoryId) => {
    const category = Array.isArray(categories) ? categories.find(c => c.id === categoryId) : null
    return category ? (category.name_arabic || category.name) : 'غير محدد'
  }

  const getBrandName = (brandId) => {
    const brand = Array.isArray(brands) ? brands.find(b => b.id === brandId) : null
    return brand ? (brand.name_arabic || brand.name) : 'غير محدد'
  }

  const getStockStatus = (product) => {
    if (product.stock_quantity <= 0) {
      return { status: 'out', text: 'نفذ المخزون', color: 'bg-red-500' }
    } else if (product.stock_quantity <= product.min_stock_quantity) {
      return { status: 'low', text: 'مخزون منخفض', color: 'bg-yellow-500' }
    } else {
      return { status: 'ok', text: 'متوفر', color: 'bg-green-500' }
    }
  }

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
          <h2 className="text-4xl font-bold text-transparent bg-gradient-to-r from-black to-amber-900 bg-clip-text">📦 إدارة المنتجات</h2>
          <p className="text-2xl text-amber-800 font-medium">إضافة وتعديل وحذف المنتجات</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} className="bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold border-2 border-green-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-6 py-3 text-lg">
          <Plus className="h-5 w-5 ml-2" />
          ➕ إضافة منتج جديد
        </Button>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="ابحث عن منتج..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          const stockStatus = getStockStatus(product)
          return (
            <Card key={product.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-lg">
                        {product.name_arabic || product.name}
                      </CardTitle>
                      {product.is_featured && (
                        <Badge className="bg-yellow-500 text-white">⭐ مميز</Badge>
                      )}
                      {product.is_new_product && (
                        <Badge className="bg-blue-500 text-white">🆕 جديد</Badge>
                      )}
                    </div>
                    <CardDescription>
                      {product.name !== product.name_arabic && product.name}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge className={stockStatus.color + " text-white"}>
                      {stockStatus.text}
                    </Badge>
                    <div className="text-lg font-bold text-green-600">
                      {product.price} د.أ
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-2">
                  {product.description && (
                    <div className="text-sm text-gray-500 line-clamp-2">
                      {product.description}
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="font-bold">التصنيف:</span> {getCategoryName(product.category_id)}
                    </div>
                    <div>
                      <span className="font-bold">العلامة:</span> {getBrandName(product.brand_id)}
                    </div>
                    <div>
                      <span className="font-bold">المخزون:</span> {product.stock_quantity}
                    </div>
                    <div>
                      <span className="font-bold">الحد الأدنى:</span> {product.min_stock_quantity}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline" onClick={() => handleView(product)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleEdit(product)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(product.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Add Product Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>إضافة منتج جديد</DialogTitle>
            <DialogDescription>
              أدخل بيانات المنتج الجديد
            </DialogDescription>
          </DialogHeader>
          <ProductForm
            formData={formData}
            handleInputChange={handleInputChange}
            categories={categories}
            brands={brands}
            suppliers={suppliers}
            selectedProduct={selectedProduct}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowAddDialog(false)
              resetForm()
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تعديل المنتج</DialogTitle>
            <DialogDescription>
              تعديل بيانات المنتج: {selectedProduct?.name_arabic || selectedProduct?.name}
            </DialogDescription>
          </DialogHeader>
          <ProductForm
            formData={formData}
            handleInputChange={handleInputChange}
            categories={categories}
            brands={brands}
            suppliers={suppliers}
            selectedProduct={selectedProduct}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowEditDialog(false)
              setSelectedProduct(null)
              resetForm()
            }}
          />
        </DialogContent>
      </Dialog>

      {/* View Product Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل المنتج</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4 text-right">
              <div className="flex items-center gap-2">
                <div>
                  <Label className="font-bold text-lg">{selectedProduct.name_arabic || selectedProduct.name}</Label>
                  {selectedProduct.name !== selectedProduct.name_arabic && (
                    <p className="text-gray-600">{selectedProduct.name}</p>
                  )}
                </div>
              </div>
              
              {selectedProduct.description && (
                <div>
                  <Label className="font-bold">الوصف:</Label>
                  <p className="text-gray-700">{selectedProduct.description}</p>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="font-bold">السعر:</Label>
                  <p className="text-green-600 font-bold">{selectedProduct.price} د.أ</p>
                </div>
                <div>
                  <Label className="font-bold">المخزون:</Label>
                  <p className="text-gray-700">{selectedProduct.stock_quantity}</p>
                </div>
                <div>
                  <Label className="font-bold">التصنيف:</Label>
                  <p className="text-gray-700">{getCategoryName(selectedProduct.category_id)}</p>
                </div>
                <div>
                  <Label className="font-bold">العلامة التجارية:</Label>
                  <p className="text-gray-700">{getBrandName(selectedProduct.brand_id)}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 