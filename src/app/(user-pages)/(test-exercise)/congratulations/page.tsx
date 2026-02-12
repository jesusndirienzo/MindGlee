'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import GuestCTA from '@/components/congratulations/GuestCTA'
import AuthenticatedCTA from '@/components/congratulations/AuthenticatedCTA'
import AnimatedGradientBackground from '@/components/AnimatedGradientBackground'

export default function CongratulationsPage() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null)

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setIsLoggedIn(!!user)
    }
    checkAuth()
  }, [])

  if (isLoggedIn === null) {
    return (
      <div className='min-h-screen'>
        <AnimatedGradientBackground>
          <div className='h-screen' />
        </AnimatedGradientBackground>
      </div>
    )
  }

  return (
    <div className='min-h-screen flex flex-col text-white text-shadow-lg'>
      <div className='flex-1 flex flex-col'>
        <AnimatedGradientBackground>
          <div className='h-full min-h-screen flex flex-col justify-between py-8 px-4'>
            <div className='flex flex-col items-center text-center flex-1 mt-30'>
              <h1 className='title mb-12'>congratulations!</h1>
              <p className='body max-w-md subtitle'>
                you have completed your exercises
                <br />
                take a moment to notice how you feel
              </p>
            </div>

            <div className='w-full mb-[400px]'>
              {isLoggedIn ? <AuthenticatedCTA /> : <GuestCTA />}
            </div>
          </div>
        </AnimatedGradientBackground>
      </div>
    </div>
  )
}

