import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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

const AuthForm = dynamic(() => import('./auth-form'), { 
  ssr: false,
  loading: () => <AuthFormSkeleton />
})

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-white dark:bg-zinc-950 px-6 sm:px-0">
      <style>{`
        @keyframes flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
      
      <div className="w-full max-w-[350px] space-y-6">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">MindGlee</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Your daily journey to mental wellness.
          </p>
        </div>

        <Card className="border-0 shadow-xl shadow-zinc-200/40 dark:shadow-none dark:bg-zinc-900">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold text-center text-zinc-800 dark:text-zinc-200">Welcome</CardTitle>
            <CardDescription className="text-center text-zinc-500">
              Sign in to continue your progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AuthForm />
          </CardContent>
        </Card>
        
        <p className="px-8 text-center text-xs text-zinc-400">
          By clicking continue, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  )
}
