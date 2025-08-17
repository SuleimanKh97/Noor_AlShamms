import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog.jsx'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Search,
  Save,
  User,
  BookOpen
} from 'lucide-react'
import apiService from '../../lib/api.js'
import { showError, showDeleteConfirm } from '../../lib/sweetAlert.js'

// Separate BrandForm component to prevent re-rendering issues
const BrandForm = ({ formData, handleInputChange, selectedBrand, onSubmit, onCancel }) => (
  <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-2xl">
    <form onSubmit={onSubmit} className="space-y-8" dir="rtl">
      {/* معلومات العلامة التجارية الأساسية */}
      <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
          🏭 معلومات العلامة التجارية الأساسية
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
              placeholder="أدخل اسم العلامة التجارية بالإنجليزية..."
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
              placeholder="أدخل اسم العلامة التجارية بالعربية..."
            />
          </div>
        </div>
      </div>

      {/* معلومات إضافية */}
      <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
          📋 معلومات إضافية
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label htmlFor="logo_url" className="text-lg font-bold text-amber-800 flex items-center">
              🖼️ رابط الشعار
            </Label>
            <Input
              id="logo_url"
              value={formData.logo_url}
              onChange={(e) => handleInputChange('logo_url', e.target.value)}
              className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
              placeholder="أدخل رابط شعار العلامة التجارية..."
            />
          </div>
        </div>
      </div>

      {/* الوصف */}
      <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
          📝 وصف العلامة التجارية
        </h3>
        <div className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="description" className="text-lg font-bold text-amber-800 flex items-center">
              📝 الوصف
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300 min-h-[120px]"
              placeholder="أدخل وصف العلامة التجارية..."
            />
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
          {selectedBrand ? '✅ تحديث العلامة التجارية' : '➕ إضافة علامة تجارية'}
        </Button>
      </div>
    </form>
  </div>
)

export default function BrandsManagement() {
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedBrand, setSelectedBrand] = useState(null)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    name_arabic: '',
    description: '',
    logo_url: ''
  })

  useEffect(() => {
    loadBrands()
  }, [])

  const loadBrands = async () => {
    setLoading(true)
    try {
      const response = await apiService.getBrands()
      setBrands(response || [])
    } catch (error) {
      console.error('Error loading brands:', error)
      setBrands([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log('🔍 formData being sent:', formData)
    try {
      if (selectedBrand) {
        await apiService.updateBrand(selectedBrand.id, formData)
      } else {
        await apiService.createBrand(formData)
      }
      await loadBrands()
      setShowAddDialog(false)
      setShowEditDialog(false)
      setSelectedBrand(null)
      resetForm()
    } catch (error) {
      console.error('Error saving brand:', error)
      showError('حدث خطأ أثناء حفظ العلامة التجارية')
    }
  }

  const handleDelete = async (brandId) => {
    const result = await showDeleteConfirm('العلامة التجارية')
    if (result.isConfirmed) {
      try {
        await apiService.deleteBrand(brandId)
        await loadBrands()
      } catch (error) {
        console.error('Error deleting brand:', error)
        showError('حدث خطأ أثناء حذف العلامة التجارية')
      }
    }
  }

  const handleEdit = (brand) => {
    setSelectedBrand(brand)
    setFormData({
      name: brand.name || '',
      name_arabic: brand.name_arabic || '',
      description: brand.description || '',
      logo_url: brand.logo_url || ''
    })
    setShowEditDialog(true)
  }

  const handleView = (brand) => {
    setSelectedBrand(brand)
    setShowViewDialog(true)
  }

  const resetForm = () => {
    const cleanFormData = {
      name: '',
      name_arabic: '',
      description: '',
      logo_url: ''
    }
    console.log('🧹 Resetting form to:', cleanFormData)
    setFormData(cleanFormData)
  }

  const handleInputChange = (field, value) => {
    console.log('📝 Input change:', field, '=', value)
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: value
      }
      console.log('📝 New formData:', newData)
      return newData
    })
  }

  const filteredBrands = Array.isArray(brands) ? brands.filter(brand =>
    brand.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    brand.name_arabic?.includes(searchTerm) ||
    brand.description?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : []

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
          <h2 className="text-4xl font-bold text-transparent bg-gradient-to-r from-black to-amber-900 bg-clip-text">🏭 إدارة العلامات التجارية</h2>
          <p className="text-2xl text-amber-800 font-medium">🏷️ إضافة وتعديل وحذف العلامات التجارية</p>
        </div>
        <Button onClick={() => {
          resetForm()
          setShowAddDialog(true)
        }} className="bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold border-2 border-green-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-6 py-3 text-lg">
          <Plus className="h-5 w-5 ml-2" />
          ➕ إضافة علامة تجارية جديدة
        </Button>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="ابحث عن علامة تجارية..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
          </div>
        </div>
      </div>

      {/* Brands Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBrands.map((brand) => (
          <Card key={brand.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg">
                    {brand.name_arabic || brand.name}
                  </CardTitle>
                  <CardDescription>
                    {brand.name !== brand.name_arabic && brand.name}
                  </CardDescription>
                </div>
                {brand.logo_url && (
                  <div className="w-12 h-12 rounded-lg overflow-hidden border-2 border-amber-300">
                    <img 
                      src={brand.logo_url} 
                      alt="شعار العلامة التجارية"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                  </div>
                )}
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-2">
                {brand.description && (
                  <div className="text-sm text-gray-600 line-clamp-2">
                    {brand.description}
                  </div>
                )}
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" onClick={() => handleView(brand)}>
                  <Eye className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleEdit(brand)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleDelete(brand.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Brand Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>إضافة علامة تجارية جديدة</DialogTitle>
            <DialogDescription>
              أدخل بيانات العلامة التجارية الجديدة
            </DialogDescription>
          </DialogHeader>
          <BrandForm
            formData={formData}
            handleInputChange={handleInputChange}
            selectedBrand={selectedBrand}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowAddDialog(false)
              resetForm()
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Brand Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تعديل العلامة التجارية</DialogTitle>
            <DialogDescription>
              تعديل بيانات العلامة التجارية: {selectedBrand?.name_arabic || selectedBrand?.name}
            </DialogDescription>
          </DialogHeader>
          <BrandForm
            formData={formData}
            handleInputChange={handleInputChange}
            selectedBrand={selectedBrand}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowEditDialog(false)
              setSelectedBrand(null)
              resetForm()
            }}
          />
        </DialogContent>
      </Dialog>

      {/* View Brand Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل العلامة التجارية</DialogTitle>
          </DialogHeader>
          {selectedBrand && (
            <div className="space-y-4 text-right">
              <div className="flex items-center gap-4">
                <div>
                  <Label className="font-bold text-lg">{selectedBrand.name_arabic || selectedBrand.name}</Label>
                  {selectedBrand.name !== selectedBrand.name_arabic && (
                    <p className="text-gray-600">{selectedBrand.name}</p>
                  )}
                </div>
                {selectedBrand.logo_url && (
                  <div className="w-16 h-16 rounded-lg overflow-hidden border-2 border-amber-300">
                    <img 
                      src={selectedBrand.logo_url} 
                      alt="شعار العلامة التجارية"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                  </div>
                )}
              </div>
              
              {selectedBrand.description && (
                <div>
                  <Label className="font-bold">الوصف:</Label>
                  <p className="text-gray-700">{selectedBrand.description}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 