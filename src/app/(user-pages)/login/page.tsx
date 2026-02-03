import AuthFormWrapper from './auth-form-wrapper'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { BackButton } from '@/components/back-button/back-button'

export default async function LoginPage() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect('/your-journey')
  }

  return (
    <div className='flex flex-col items-center min-h-screen bg-white px-8 font-sans tracking-tight'>
      {/* Top Navigation */}
      <div className='w-full flex justify-start mt-6 mb-12'>
        <BackButton />
      </div>

      {/* Header Section */}
      <div className='text-center my-12'>
        <h1 className='text-3xl font-medium text-black mb-3'>Welcome</h1>
        <p className='text-sm text-gray-400 '>
          login or sign up to start using our app
        </p>
      </div>

      {/* Auth Form Container */}
      <div className='w-full max-w-sm'>
        <AuthFormWrapper />
      </div>

      {/* Footer Legal - Optional addition for mobile layout balance */}
      <div className='mt-auto pt-12 text-center'>
        <p className='text-[10px] text-gray-500'>
          by continuing, you agree to our terms & privacy policy
        </p>
      </div>
    </div>
  )
}
