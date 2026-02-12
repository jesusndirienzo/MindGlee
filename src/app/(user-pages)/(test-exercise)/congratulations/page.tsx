'use client'

import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import GuestCTA from '@/components/congratulations/GuestCTA'
import AuthenticatedCTA from '@/components/congratulations/AuthenticatedCTA'
import AnimatedGradientBackground from '@/components/AnimatedGradientBackground'

const getCssVariable = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()

export default function CongratulationsPage() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null)

  const gradientColors = useMemo(() => {
    if (typeof window === 'undefined') return []
    return [
      getCssVariable('--color-violet'),
      getCssVariable('--color-indigo'),
      getCssVariable('--color-blue'),
      getCssVariable('--color-emerald'),
    ]
  }, [])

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

  return (
    <div className='min-h-screen flex flex-col text-white text-shadow-lg'>
      {/* Gradient Background */}
      <div className='flex-1 flex flex-col'>
        <AnimatedGradientBackground>
          <div className='h-full min-h-screen flex flex-col justify-between py-8 px-4'>
            {/* Top Section - Content */}
            <div className='flex flex-col items-center text-center flex-1 mt-30'>
              <h1 className='title mb-12'>congratulations!</h1>
              <p className='body max-w-md subtitle'>
                you have completed your exercises
                <br />
                take a moment to notice how you feel
              </p>
            </div>

            {/* Bottom Section - CTA */}
            <div className='w-full mb-[400px]'>
              {isLoggedIn === null ? (
                <div className='h-14' />
              ) : isLoggedIn ? (
                <AuthenticatedCTA />
              ) : (
                <GuestCTA />
              )}
            </div>
          </div>
        </AnimatedGradientBackground>
      </div>
    </div>
  )
}
