import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Search, ArrowLeft, Filter, ShoppingCart, Star, MessageCircle } from 'lucide-react'
import { showSuccess, showError } from '@/lib/sweetAlert.js'
import apiService from '@/lib/api.js'

// Product Card Component
function ProductCard({ product, onWhatsAppInquiry }) {
  const [isLoading, setIsLoading] = useState(false)

  const handleWhatsAppInquiry = async () => {
    setIsLoading(true)
    try {
      await onWhatsAppInquiry(product)
    } catch (error) {
      console.error('Error with WhatsApp inquiry:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getProductImage = () => {
    if (product.image_url) {
      return product.image_url
    }
    if (product.imageUrl) {
      return product.imageUrl
    }
    if (product.images && product.images.length > 0) {
      return product.images[0].image_url || product.images[0].imageUrl
    }
    return '/royal-study-logo.png'
  }

  const getProductTitle = () => {
    return product.name_arabic || product.name || 'اسم غير محدد'
  }

  const getBrandName = () => {
    if (product.brand) {
      return product.brand.name_arabic || product.brand.name
    }
    return 'علامة تجارية غير محددة'
  }

  const getCategoryName = () => {
    if (product.category) {
      return product.category.name_arabic || product.category.name
    }
    return 'تصنيف غير محدد'
  }

  const getPrice = () => {
    return product.price ? `${product.price} د.أ` : 'السعر غير محدد'
  }

  const isAvailable = () => {
    return product.stock_quantity > 0
  }

  return (
    <Card className="glass-card overflow-hidden hover-lift transition-all duration-500" dir="rtl">
      <div className="relative">
        {/* Product Image */}
        <div className="aspect-[3/4] bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
          <img
            src={getProductImage()}
            alt={getProductTitle()}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = '/royal-study-logo.png'
            }}
          />
        </div>

        {/* Badges with Neumorphism */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {product.is_featured && (
            <div className="neumorphism px-3 py-1 rounded-xl">
              <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white border-0">
                ⭐ مميز
              </Badge>
            </div>
          )}
          {product.is_new_product && (
            <div className="neumorphism px-3 py-1 rounded-xl">
              <Badge className="bg-gradient-to-r from-green-400 to-green-600 text-white border-0">
                🆕 جديد
              </Badge>
            </div>
          )}
          {product.stock_quantity <= product.min_stock_quantity && (
            <div className="neumorphism px-3 py-1 rounded-xl">
              <Badge className="bg-gradient-to-r from-red-400 to-red-600 text-white border-0">
                ⚠️ نفاد قريب
              </Badge>
            </div>
          )}
        </div>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <h3 className="font-bold text-xl text-right line-clamp-2 text-gray-900">
            {getProductTitle()}
          </h3>
          
          <div className="space-y-2">
            <p className="text-sm text-gray-700 text-right">
              <span className="font-semibold">العلامة التجارية:</span> {getBrandName()}
            </p>
            
            <p className="text-sm text-gray-600 text-right">
              <span className="font-semibold">التصنيف:</span> {getCategoryName()}
            </p>
          </div>
          
          <div className="flex items-center justify-between pt-4">
            <div className="text-right">
              <p className="font-bold text-2xl text-gradient-to-r from-yellow-600 to-yellow-800">{getPrice()}</p>
              <p className={`text-sm font-semibold ${isAvailable() ? 'text-green-600' : 'text-red-600'}`}>
                {isAvailable() ? '✅ متوفر' : '❌ غير متوفر'}
              </p>
              {product.stock_quantity > 0 && (
                <p className="text-xs text-gray-500">
                  الكمية المتوفرة: {product.stock_quantity}
                </p>
              )}
            </div>
          </div>
          
          <div className="pt-4">
            <Button
              size="lg"
              onClick={handleWhatsAppInquiry}
              disabled={isLoading}
              className="w-full neumorphism text-black hover:bg-yellow-500 hover:text-black transition-all duration-300 rounded-xl py-3"
            >
              <MessageCircle className="h-5 w-5 ml-2" />
              {isLoading ? 'جاري الإرسال...' : '💬 طلب عبر واتساب'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Products Grid Component
function ProductsGrid({ products, loading, onWhatsAppInquiry }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {[...Array(8)].map((_, index) => (
          <Card key={index} className="glass-card overflow-hidden">
            <div className="aspect-[3/4] bg-gradient-to-br from-amber-100 to-amber-200 animate-pulse shimmer"></div>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="h-6 bg-gradient-to-r from-amber-200 to-amber-300 rounded animate-pulse shimmer"></div>
                <div className="h-4 bg-gradient-to-r from-amber-200 to-amber-300 rounded animate-pulse shimmer w-3/4"></div>
                <div className="h-4 bg-gradient-to-r from-amber-200 to-amber-300 rounded animate-pulse shimmer w-1/2"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="neumorphism p-12 rounded-3xl inline-block">
          <ShoppingCart className="h-20 w-20 text-amber-400 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-amber-800 mb-4">لا توجد منتجات</h3>
          <p className="text-amber-600">لم يتم العثور على منتجات في هذا القسم</p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onWhatsAppInquiry={onWhatsAppInquiry}
        />
      ))}
    </div>
  )
}

// Main Products Page Component
function ProductsPage({ onBack, onWhatsAppInquiry, initialCategory = 'all', initialBrand = 'all' }) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedBrand, setSelectedBrand] = useState(initialBrand)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    loadProducts()
    loadCategories()
    loadBrands()
  }, [currentPage, selectedCategory, selectedBrand, searchTerm])

  const loadProducts = async () => {
    setLoading(true)
    try {
      const response = await apiService.getProducts(
        currentPage, 
        12, 
        searchTerm, 
        selectedCategory !== 'all' ? selectedCategory : null,
        selectedBrand !== 'all' ? selectedBrand : null
      )
      
      if (response && response.items) {
        setProducts(response.items)
        setTotalPages(response.totalPages || 1)
      } else {
        setProducts([])
        setTotalPages(1)
      }
    } catch (error) {
      console.error('Error loading products:', error)
      setProducts([])
      setTotalPages(1)
    } finally {
      setLoading(false)
    }
  }

  const loadCategories = async () => {
    try {
      const response = await apiService.getCategories()
      if (response) {
        setCategories(response)
      }
    } catch (error) {
      console.error('Error loading categories:', error)
    }
  }

  const loadBrands = async () => {
    try {
      const response = await apiService.getBrands()
      if (response) {
        setBrands(response)
      }
    } catch (error) {
      console.error('Error loading brands:', error)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setCurrentPage(1)
  }

  const handleCategoryChange = (value) => {
    setSelectedCategory(value)
    setCurrentPage(1)
  }

  const handleBrandChange = (value) => {
    setSelectedBrand(value)
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 to-yellow-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Button
              onClick={onBack}
              variant="ghost"
              className="text-white hover:bg-yellow-700 rounded-xl"
            >
              <ArrowLeft className="h-5 w-5 ml-2" />
              العودة للرئيسية
            </Button>
            <h1 className="text-3xl font-bold">🛍 جميع المنتجات</h1>
            <div className="w-10"></div> {/* Spacer */}
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="container mx-auto px-4 py-8">
        <div className="neumorphism p-6 rounded-3xl mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-yellow-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="🔍 ابحث عن منتجك المفضل..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-12 text-right neumorphism-inset border-0 focus:ring-2 focus:ring-yellow-400 rounded-2xl"
              />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 text-right">التصنيف</label>
                <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                  <SelectTrigger className="neumorphism-inset border-0 focus:ring-2 focus:ring-yellow-400 rounded-xl">
                    <SelectValue placeholder="اختر التصنيف" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع التصنيفات</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id.toString()}>
                        {category.nameArabic || category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 text-right">العلامة التجارية</label>
                <Select value={selectedBrand} onValueChange={handleBrandChange}>
                  <SelectTrigger className="neumorphism-inset border-0 focus:ring-2 focus:ring-yellow-400 rounded-xl">
                    <SelectValue placeholder="اختر العلامة التجارية" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع العلامات التجارية</SelectItem>
                    {brands.map((brand) => (
                      <SelectItem key={brand.id} value={brand.id.toString()}>
                        {brand.nameArabic || brand.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </form>
        </div>

        {/* Products Grid */}
        <ProductsGrid
          products={products}
          loading={loading}
          onWhatsAppInquiry={onWhatsAppInquiry}
        />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-12">
            <div className="neumorphism p-4 rounded-2xl">
              <div className="flex space-x-2 space-x-reverse">
                <Button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  variant="outline"
                  className="neumorphism text-black hover:bg-yellow-400 rounded-xl"
                >
                  السابق
                </Button>
                
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1
                  if (
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1)
                  ) {
                    return (
                      <Button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        variant={currentPage === page ? "default" : "outline"}
                        className={`neumorphism rounded-xl ${
                          currentPage === page
                            ? "bg-yellow-500 text-black hover:bg-yellow-400"
                            : "text-black hover:bg-yellow-400"
                        }`}
                      >
                        {page}
                      </Button>
                    )
                  } else if (
                    page === currentPage - 2 ||
                    page === currentPage + 2
                  ) {
                    return (
                      <span key={page} className="px-3 py-2 text-gray-500">
                        ...
                      </span>
                    )
                  }
                  return null
                })}
                
                <Button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  variant="outline"
                  className="neumorphism text-black hover:bg-yellow-400 rounded-xl"
                >
                  التالي
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductsPage
