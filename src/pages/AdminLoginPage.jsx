import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { ArrowLeft, Lock, User, Eye, EyeOff } from 'lucide-react'
import { showSuccess, showError } from '@/lib/sweetAlert.js'
import apiService from '@/lib/api.js'

export default function AdminLoginPage({ onBack, onLoginSuccess }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await apiService.login(formData.email, formData.password)
      
      if (response.user) {
        // تحقق من أن المستخدم مدير
        const isAdmin = await apiService.isAdmin()
        
        if (isAdmin) {
          console.log('🔍 المستخدم مدير، جاري استدعاء onLoginSuccess...')
          showSuccess('تم تسجيل الدخول بنجاح!', 'مرحباً بك في لوحة التحكم')
          onLoginSuccess(response.user)
        } else {
          console.log('❌ المستخدم ليس مدير')
          showError('خطأ في الصلاحيات', 'هذا الحساب ليس لديه صلاحيات المدير')
          await apiService.logout()
        }
      } else {
        showError('خطأ في تسجيل الدخول', 'تأكد من البريد الإلكتروني وكلمة المرور')
      }
    } catch (error) {
      console.error('Login error:', error)
      showError('خطأ في تسجيل الدخول', 'تأكد من البريد الإلكتروني وكلمة المرور')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 flex items-center justify-center p-4" dir="rtl">
      <Card className="w-full max-w-md glass-card">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
            <Lock className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">تسجيل دخول المدير</CardTitle>
          <CardDescription className="text-gray-600">
            أدخل بياناتك للوصول إلى لوحة التحكم
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <div className="relative">
                <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="أدخل بريدك الإلكتروني"
                  className="pr-10 neumorphism-inset"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="أدخل كلمة المرور"
                  className="pr-10 neumorphism-inset"
                  required
                />
              </div>
            </div>
            
            <Button
              type="submit"
              className="w-full neumorphism text-black hover:bg-yellow-500 hover:text-black transition-all duration-300"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black ml-2"></div>
                  جاري تسجيل الدخول...
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4 ml-2" />
                  تسجيل الدخول
                </>
              )}
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4 ml-2" />
              العودة للرئيسية
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
