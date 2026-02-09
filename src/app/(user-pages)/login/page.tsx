import AuthFormWrapper from './auth-form-wrapper'
import { getAuthenticatedUser } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { BackButton } from '@/components/ui-components/BackButton'

export default async function LoginPage() {
  const user = await getAuthenticatedUser()

  if (user) {
    redirect('/your-journey')
  }

  return (
    <div className='flex flex-col items-center min-h-screen px-8 font-sans tracking-tight'>
      <div className='w-full flex justify-start mt-6 mb-12'>
        <BackButton />
      </div>

      <div className='w-full max-w-sm'>
        <AuthFormWrapper />
      </div>

      <div className='mt-auto pt-12 text-center'>
        <p className='text-[10px] text-gray-500'>
          by continuing, you agree to our terms & privacy policy
        </p>
      </div>
    </div>
  )
}
