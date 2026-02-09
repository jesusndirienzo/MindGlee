'use client'

import { useEffect, useMemo, useState } from 'react'
import { MeshGradient } from '@paper-design/shaders-react'
import { createClient } from '@/utils/supabase/client'
import GuestCTA from '@/components/congratulations/GuestCTA'
import AuthenticatedCTA from '@/components/congratulations/AuthenticatedCTA'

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
    <div className='min-h-[85vh] flex flex-col text-white text-shadow-accent'>
      {/* Gradient Background */}
      <div className='fixed inset-0 -z-10'>
        {gradientColors.length > 0 && (
          <MeshGradient
            speed={0.3}
            distortion={0.5}
            swirl={0.5}
            colors={gradientColors}
            style={{
              height: '100vh',
              width: '100vw',
            }}
          />
        )}
      </div>

      {/* Content */}
      <div className='relative z-10 flex flex-col flex-1 justify-around'>
        {/* Top Section - Congratulations */}
        <div className='flex flex-col justify-around items-center text-center'>
          <h1 className='title mb-12'>Congratulations!</h1>
          <p className='subtitle'>
            {
              "You've completed your breathing exercise. Take a moment to notice how you feel."
            }
          </p>
        </div>

        {/* Bottom Section - CTA */}
        <div className=''>
          {isLoggedIn === null ? (
            <div className='h-14' />
          ) : isLoggedIn ? (
            <AuthenticatedCTA />
          ) : (
            <GuestCTA />
          )}
        </div>
      </div>
    </div>
  )
}
