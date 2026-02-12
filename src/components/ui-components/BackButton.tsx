'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

interface BackButtonProps {
  fallbackRoute?: string
}

export function BackButton({ fallbackRoute }: BackButtonProps) {
  const router = useRouter()

  const handleBack = () => {
    if (fallbackRoute) {
      router.push(fallbackRoute)
    } else {
      router.back()
    }
  }

  return (
    <Button
      variant='outline'
      size='icon'
      onClick={handleBack}
      className='rounded-full h-9 w-9 border border-stone-500 hover:bg-gray-100 transition-colors'
    >
      <ArrowLeft className='h-6 w-6 text-stone-500' />
    </Button>
  )
}
