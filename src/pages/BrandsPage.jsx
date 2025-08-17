import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Search, ArrowLeft, Building2, Package, Star, Eye } from 'lucide-react'
import { showSuccess, showError } from '@/lib/sweetAlert.js'
import apiService from '@/lib/api.js'

// Brand Card Component
function BrandCard({ brand, onViewBrand, onViewBrandProducts }) {
  const getBrandImage = () => {
    if (brand.logoUrl) {
      return brand.logoUrl
    }
    if (brand.images && brand.images.length > 0) {
      return brand.images[0].imageUrl
    }
    return 'https://via.placeholder.com/300x200/f0f0f0/666?text=علامة+تجارية'
  }

  const getBrandName = () => {
    return brand.nameArabic || brand.name || 'اسم غير محدد'
  }

  const getBrandDescription = () => {
    return brand.descriptionArabic || brand.description || 'لا يوجد وصف متاح'
  }

  return (
    <Card className="glass-card overflow-hidden hover-lift transition-all duration-500" dir="rtl">
      <div className="relative">
        {/* Brand Image */}
        <div className="aspect-[3/2] bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
          <img
            src={getBrandImage()}
            alt={getBrandName()}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x200/f0f0f0/666?text=علامة+تجارية'
            }}
          />
        </div>

        {/* Badges with Neumorphism */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {brand.isFeatured && (
            <div className="neumorphism px-3 py-1 rounded-xl">
              <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white border-0">
                ⭐ مميزة
              </Badge>
            </div>
          )}
          {brand.isActive && (
            <div className="neumorphism px-3 py-1 rounded-xl">
              <Badge className="bg-gradient-to-r from-green-400 to-green-600 text-white border-0">
                ✅ نشطة
              </Badge>
            </div>
          )}
        </div>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <h3 className="font-bold text-xl text-right line-clamp-2 text-gray-900">
            {getBrandName()}
          </h3>
          
          <p className="text-sm text-gray-600 text-right line-clamp-3">
            {getBrandDescription()}
          </p>
          
          <div className="flex items-center justify-between pt-4">
            <div className="text-right">
              {brand.productsCount && (
                <p className="text-sm text-gray-500">
                  عدد المنتجات: {brand.productsCount}
                </p>
              )}
            </div>
          </div>
          
          <div className="pt-4 flex gap-3">
            <Button
              size="sm"
              onClick={() => onViewBrand(brand)}
              variant="outline"
              className="flex-1 neumorphism text-black hover:bg-yellow-400 rounded-xl transition-all duration-300"
            >
              <Eye className="h-4 w-4 ml-2" />
              التفاصيل
            </Button>
            <Button
              size="sm"
              onClick={() => onViewBrandProducts(brand)}
              className="flex-1 neumorphism text-black hover:bg-yellow-500 rounded-xl transition-all duration-300"
            >
              <Package className="h-4 w-4 ml-2" />
              المنتجات
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Brands Grid Component
function BrandsGrid({ brands, loading, onViewBrand, onViewBrandProducts }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {[...Array(8)].map((_, index) => (
          <Card key={index} className="glass-card overflow-hidden">
            <div className="aspect-[3/2] bg-gradient-to-br from-amber-100 to-amber-200 animate-pulse shimmer"></div>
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

  if (!brands || brands.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="neumorphism p-12 rounded-3xl inline-block">
          <Building2 className="h-20 w-20 text-amber-400 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-amber-800 mb-4">لا توجد علامات تجارية</h3>
          <p className="text-amber-600">لم يتم العثور على علامات تجارية في هذا القسم</p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {brands.map((brand) => (
        <BrandCard
          key={brand.id}
          brand={brand}
          onViewBrand={onViewBrand}
          onViewBrandProducts={onViewBrandProducts}
        />
      ))}
    </div>
  )
}

// Main Brands Page Component
function BrandsPage({ onBack, onViewBrand, onViewBrandProducts }) {
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    loadBrands()
  }, [currentPage, searchTerm])

  const loadBrands = async () => {
    setLoading(true)
    try {
      const response = await apiService.getBrands()
      
      if (response) {
        let filteredBrands = response
        
        // Filter by search term
        if (searchTerm.trim()) {
          filteredBrands = response.filter(brand => 
            (brand.nameArabic && brand.nameArabic.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (brand.name && brand.name.toLowerCase().includes(searchTerm.toLowerCase()))
          )
        }
        
        setBrands(filteredBrands)
        setTotalPages(Math.ceil(filteredBrands.length / 12))
      } else {
        setBrands([])
        setTotalPages(1)
      }
    } catch (error) {
      console.error('Error loading brands:', error)
      setBrands([])
      setTotalPages(1)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Paginate brands
  const paginatedBrands = brands.slice((currentPage - 1) * 12, currentPage * 12)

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
            <h1 className="text-3xl font-bold">🏢 العلامات التجارية</h1>
            <div className="w-10"></div> {/* Spacer */}
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="container mx-auto px-4 py-8">
        <div className="neumorphism p-6 rounded-3xl mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-yellow-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="🔍 ابحث عن علامة تجارية..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-12 text-right neumorphism-inset border-0 focus:ring-2 focus:ring-yellow-400 rounded-2xl"
              />
            </div>
          </form>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="neumorphism p-6 rounded-2xl text-center">
            <Building2 className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{brands.length}</h3>
            <p className="text-gray-600">علامة تجارية</p>
          </div>
          <div className="neumorphism p-6 rounded-2xl text-center">
            <Star className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {brands.filter(brand => brand.isFeatured).length}
            </h3>
            <p className="text-gray-600">علامة مميزة</p>
          </div>
          <div className="neumorphism p-6 rounded-2xl text-center">
            <Package className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {brands.reduce((total, brand) => total + (brand.productsCount || 0), 0)}
            </h3>
            <p className="text-gray-600">منتج إجمالي</p>
          </div>
        </div>

        {/* Brands Grid */}
        <BrandsGrid
          brands={paginatedBrands}
          loading={loading}
          onViewBrand={onViewBrand}
          onViewBrandProducts={onViewBrandProducts}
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

export default BrandsPage
