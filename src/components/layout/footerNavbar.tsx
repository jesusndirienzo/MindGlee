'use client'

import { useMemo } from 'react'
import {
  Settings,
  ChartNoAxesColumnIncreasing,
  CircleUserRound,
} from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MeshGradient } from '@paper-design/shaders-react'

const getCssVariable = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()

export default function FooterNavbar() {
  const pathname = usePathname()
  const isJourneyPage = pathname === '/your-journey'

  const gradientColors = useMemo(() => {
    if (typeof window === 'undefined') return []
    return [
      getCssVariable('--color-violet'),
      getCssVariable('--color-indigo'),
      getCssVariable('--color-blue'),
      getCssVariable('--color-emerald'),
      getCssVariable('--color-lime'),
    ]
  }, [])

  return (
    <div className='fixed bottom-0 left-0 w-full sm:hidden bg-color-main z-50'>
      <div className='relative'>
        {/* Separator line positioned to intersect circle center */}
        <Separator className='absolute top-10 w-full' />

        <div className='flex justify-around items-end py-12 px-6 relative'>
          {isJourneyPage ? (
            <Link
              href='/profile'
              className='flex flex-col items-center gap-1 mt-4'
            >
              <CircleUserRound size={30} strokeWidth={1} />
              <span className='text-xs'>profile</span>
            </Link>
          ) : (
            <Link
              href='/your-journey'
              className='flex flex-col items-center gap-1 mt-4'
            >
              <ChartNoAxesColumnIncreasing size={30} strokeWidth={1} />
              <span className='text-xs'>journey</span>
            </Link>
          )}

          {/* Center circle button positioned on separator */}
          <div className='flex flex-col items-center gap-1'>
            <Link
              href='/quick-relief'
              className='absolute left-1/2 -translate-x-1/2 top-0 w-20 h-20 rounded-full border border-foreground overflow-hidden flex items-center justify-center'
            >
              {gradientColors.length > 0 && (
                <MeshGradient
                  speed={0.3}
                  distortion={0.5}
                  swirl={0.5}
                  colors={gradientColors}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                  }}
                />
              )}
            </Link>
            <span className='text-xs mt-12.5'>quick relief</span>
          </div>

          <Link
            href='/settings'
            className='flex flex-col items-center gap-1 mt-4'
          >
            <Settings size={30} strokeWidth={1} />
            <span className='text-xs'>settings</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
