'use client'

import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/skeleton'
import './auth-skeleton.css' // Add this import

function AuthFormSkeleton() {
  return (
    <div className='flex flex-col space-y-4  !bg-[#90caee]'>
      <Skeleton className='h-[46px] w-full rounded-full  !bg-[#90caee]' />
      <div className='flex items-center gap-2 py-2'>
        <Skeleton className='h-[1px] w-full  !bg-[#90caee]' />
      </div>
      <div className='space-y-2'>
        <Skeleton className='h-4 w-12  !bg-[#90caee]' />
        <Skeleton className='h-[46px] w-full rounded-xl  !bg-[#90caee]' />
      </div>
      {/* Password Input Skeleton */}
      <div className='space-y-2'>
        <Skeleton className='h-4 w-16 !bg-[#90caee]' />
        <Skeleton className='h-[46px] w-full rounded-xl  !bg-[#90caee]' />
      </div>

      {/* Sign In Button Skeleton */}
      <Skeleton className='h-[46px] w-full rounded-full mt-2 !bg-[#90caee]' />
    </div>
  )
}

const AuthFormWrapper = dynamic(() => import('./auth-form'), {
  ssr: false,
  loading: () => <AuthFormSkeleton />,
})

export default AuthFormWrapper
