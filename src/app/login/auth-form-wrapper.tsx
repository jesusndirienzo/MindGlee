'use client'

import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/skeleton'

const AuthFormSkeleton = () => (
  <div className="flex flex-col space-y-4">
    {/* Google Button Skeleton */}
    <Skeleton className="h-[46px] w-full rounded-full" />
    
    {/* Divider Skeleton */}
    <div className="flex items-center gap-2 py-2">
      <Skeleton className="h-[1px] w-full" />
    </div>

    {/* Email Input Skeleton */}
    <div className="space-y-2">
      <Skeleton className="h-4 w-12" />
      <Skeleton className="h-[46px] w-full rounded-xl" />
    </div>

    {/* Password Input Skeleton */}
    <div className="space-y-2">
      <Skeleton className="h-4 w-16" />
      <Skeleton className="h-[46px] w-full rounded-xl" />
    </div>

    {/* Sign In Button Skeleton */}
    <Skeleton className="h-[46px] w-full rounded-full mt-2" />
  </div>
)

const AuthFormWrapper = dynamic(() => import('./auth-form'), { 
  ssr: false,
  loading: () => <AuthFormSkeleton />
})

export default AuthFormWrapper
