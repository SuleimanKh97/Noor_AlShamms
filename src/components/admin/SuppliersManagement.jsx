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
  Building,
  Phone,
  Mail,
  Globe
} from 'lucide-react'
import apiService from '../../lib/api.js'
import { showError, showDeleteConfirm } from '../../lib/sweetAlert.js'

// Separate SupplierForm component to prevent re-rendering issues
const SupplierForm = ({ formData, handleInputChange, selectedSupplier, onSubmit, onCancel }) => (
  <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-2xl">
    <form onSubmit={onSubmit} className="space-y-8" dir="rtl">
      {/* معلومات المورد الأساسية */}
      <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
          🚚 معلومات المورد الأساسية
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label htmlFor="name" className="text-lg font-bold text-amber-800 flex items-center">
              🚚 الاسم (إنجليزي) *
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              required
              className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
              placeholder="أدخل اسم المورد بالإنجليزية..."
            />
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="name_arabic" className="text-lg font-bold text-amber-800 flex items-center">
              🚚 الاسم (عربي) *
            </Label>
            <Input
              id="name_arabic"
              value={formData.name_arabic}
              onChange={(e) => handleInputChange('name_arabic', e.target.value)}
              required
              className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
              placeholder="أدخل اسم المورد بالعربية..."
            />
          </div>
        </div>
      </div>

      {/* معلومات الاتصال */}
      <div className="bg-white p-6 rounded-xl border-2 border-amber-300 shadow-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
          📞 معلومات الاتصال
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label htmlFor="phone" className="text-lg font-bold text-amber-800 flex items-center">
              📱 رقم الهاتف
            </Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
              placeholder="أدخل رقم الهاتف..."
            />
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="email" className="text-lg font-bold text-amber-800 flex items-center">
              📧 البريد الإلكتروني
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
              placeholder="أدخل البريد الإلكتروني..."
            />
          </div>
        </div>
        
        <div className="space-y-3 mt-6">
          <Label htmlFor="address" className="text-lg font-bold text-amber-800 flex items-center">
            📍 العنوان
          </Label>
          <Textarea
            id="address"
            value={formData.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
            rows={3}
            className="text-lg p-4 border-2 border-amber-300 focus:border-amber-500 rounded-xl bg-amber-50 focus:bg-white transition-all duration-300"
            placeholder="أدخل عنوان المورد..."
          />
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
          {selectedSupplier ? '✅ تحديث المورد' : '➕ إضافة مورد'}
        </Button>
      </div>
    </form>
  </div>
)

export default function SuppliersManagement() {
  const [suppliers, setSuppliers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSupplier, setSelectedSupplier] = useState(null)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    name_arabic: '',
    phone: '',
    email: '',
    address: ''
  })

  useEffect(() => {
    loadSuppliers()
  }, [])

  const loadSuppliers = async () => {
    setLoading(true)
    try {
      const response = await apiService.getSuppliers()
      setSuppliers(response || [])
    } catch (error) {
      console.error('Error loading suppliers:', error)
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
      if (selectedSupplier) {
        // Update existing supplier
        await apiService.updateSupplier(selectedSupplier.id, formData)
      } else {
        // Create new supplier
        await apiService.createSupplier(formData)
      }
      
      setShowAddDialog(false)
      setShowEditDialog(false)
      setSelectedSupplier(null)
      resetForm()
      loadSuppliers()
    } catch (error) {
      console.error('Error saving supplier:', error)
      showError('حدث خطأ أثناء حفظ المورد')
    }
  }

  const handleDelete = async (supplierId) => {
    const result = await showDeleteConfirm('المورد')
    if (result.isConfirmed) {
      try {
        await apiService.deleteSupplier(supplierId)
        loadSuppliers()
      } catch (error) {
        console.error('Error deleting supplier:', error)
        showError('حدث خطأ أثناء حذف المورد')
      }
    }
  }

  const handleEdit = (supplier) => {
    setSelectedSupplier(supplier)
    setFormData({
      name: supplier.name || '',
      name_arabic: supplier.name_arabic || '',
      phone: supplier.phone || '',
      email: supplier.email || '',
      address: supplier.address || ''
    })
    setShowEditDialog(true)
  }

  const handleView = (supplier) => {
    setSelectedSupplier(supplier)
    setShowViewDialog(true)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      name_arabic: '',
      phone: '',
      email: '',
      address: ''
    })
  }

  const filteredSuppliers = Array.isArray(suppliers) ? suppliers.filter(supplier =>
    supplier.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.name_arabic?.includes(searchTerm) ||
    supplier.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.phone?.includes(searchTerm)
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
          <h2 className="text-4xl font-bold text-transparent bg-gradient-to-r from-black to-amber-900 bg-clip-text">🚚 إدارة الموردين</h2>
          <p className="text-2xl text-amber-800 font-medium">🏭 إضافة وتعديل وحذف الموردين</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} className="bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold border-2 border-green-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-6 py-3 text-lg">
          <Plus className="h-5 w-5 ml-2" />
          ➕ إضافة مورد جديد
        </Button>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="ابحث عن مورد..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
          </div>
        </div>
      </div>

      {/* Suppliers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSuppliers.map((supplier) => (
          <Card key={supplier.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg">
                    {supplier.name_arabic || supplier.name}
                  </CardTitle>
                  <CardDescription>
                    {supplier.name !== supplier.name_arabic && supplier.name}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-2">
                {supplier.email && (
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span className="text-blue-600">{supplier.email}</span>
                  </div>
                )}
                
                {supplier.phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span>{supplier.phone}</span>
                  </div>
                )}
                
                {supplier.address && (
                  <div className="flex items-center gap-2 text-sm">
                    <Building className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600 line-clamp-1">{supplier.address}</span>
                  </div>
                )}
                
                {supplier.description && (
                  <div className="text-sm text-gray-600 line-clamp-2">
                    {supplier.description}
                  </div>
                )}
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" onClick={() => handleView(supplier)}>
                  <Eye className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleEdit(supplier)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleDelete(supplier.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Supplier Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>إضافة مورد جديد</DialogTitle>
            <DialogDescription>
              أدخل بيانات المورد الجديد
            </DialogDescription>
          </DialogHeader>
          <SupplierForm
            formData={formData}
            handleInputChange={handleInputChange}
            selectedSupplier={selectedSupplier}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowAddDialog(false)
              resetForm()
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Supplier Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تعديل المورد</DialogTitle>
            <DialogDescription>
              تعديل بيانات المورد: {selectedSupplier?.name_arabic || selectedSupplier?.name}
            </DialogDescription>
          </DialogHeader>
          <SupplierForm
            formData={formData}
            handleInputChange={handleInputChange}
            selectedSupplier={selectedSupplier}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowEditDialog(false)
              setSelectedSupplier(null)
              resetForm()
            }}
          />
        </DialogContent>
      </Dialog>

      {/* View Supplier Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل المورد</DialogTitle>
          </DialogHeader>
          {selectedSupplier && (
            <div className="space-y-4 text-right">
              <div>
                <Label className="font-bold text-lg">{selectedSupplier.name_arabic || selectedSupplier.name}</Label>
                {selectedSupplier.name !== selectedSupplier.name_arabic && (
                  <p className="text-gray-600">{selectedSupplier.name}</p>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedSupplier.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <div>
                      <Label className="font-bold">البريد الإلكتروني:</Label>
                      <p className="text-blue-600">{selectedSupplier.email}</p>
                    </div>
                  </div>
                )}
                
                {selectedSupplier.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <div>
                      <Label className="font-bold">رقم الهاتف:</Label>
                      <p>{selectedSupplier.phone}</p>
                    </div>
                  </div>
                )}
                
                {selectedSupplier.address && (
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-gray-500" />
                    <div>
                      <Label className="font-bold">العنوان:</Label>
                      <p className="text-gray-700">{selectedSupplier.address}</p>
                    </div>
                  </div>
                )}
              </div>
              
              {selectedSupplier.description && (
                <div>
                  <Label className="font-bold">الوصف:</Label>
                  <p className="text-gray-700">{selectedSupplier.description}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 