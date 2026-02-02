import AuthFormWrapper from './auth-form-wrapper'
import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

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
      <div className='w-full flex justify-start mb-12'>
        <Link
          href='/'
          className='w-10 h-10 flex items-center justify-center border border-gray-100 rounded-full hover:bg-gray-50 transition-colors'
        >
          <svg
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.5'
          >
            <path d='M19 12H5M5 12L12 19M5 12L12 5' />
          </svg>
        </Link>
      </div>

      {/* Header Section */}
      <div className='text-center mb-12'>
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
        <p className='text-[10px] text-gray-300 lowercase'>
          by continuing, you agree to our terms & privacy policy
        </p>
      </div>
    </div>
  )
}
