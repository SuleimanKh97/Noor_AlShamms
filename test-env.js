// ملف اختبار للتأكد من قراءة متغيرات البيئة
console.log('🔍 اختبار متغيرات البيئة:')
console.log('VITE_SUPABASE_URL:', import.meta.env.VITE_SUPABASE_URL)
console.log('VITE_SUPABASE_ANON_KEY:', import.meta.env.VITE_SUPABASE_ANON_KEY ? 'موجود' : 'مفقود')

// اختبار الاتصال بـ Supabase
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (supabaseUrl && supabaseAnonKey) {
  console.log('✅ المفاتيح موجودة')
  console.log('URL:', supabaseUrl)
  
  const supabase = createClient(supabaseUrl, supabaseAnonKey)
  
  // اختبار الاتصال
  supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
      console.error('❌ خطأ في الاتصال:', error)
    } else {
      console.log('✅ الاتصال بنجاح')
    }
  })
} else {
  console.error('❌ المفاتيح مفقودة!')
}
