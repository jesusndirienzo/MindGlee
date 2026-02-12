'use client'

import {
  Settings,
  ChartNoAxesColumnIncreasing,
  CircleUserRound,
} from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { MeshGradient } from '@paper-design/shaders-react'

export default function FooterNavbar() {
  const router = useRouter()
  const pathname = usePathname()
  const isJourneyPage = pathname === '/your-journey'

  const handleQuickReliefClick = () => {
    router.push('/anxiety-level?next=/quick-relief/exercises&from=quick-relief')
  }

  return (
    <div className='fixed bottom-0 left-0 w-full sm:hidden bg-color-main z-[100]'>
      <div className='relative'>
        {/* Separator line positioned to intersect circle center */}
        <Separator className='absolute top-10 w-full' />

        <div className='flex justify-around items-end py-12 px-6 relative mt-4'>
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
            <button
              onClick={handleQuickReliefClick}
              className='relative cursor-pointer bg-transparent border-0 p-0 bottom-12'
            >
              <MeshGradient
                speed={0.4}
                distortion={1}
                swirl={0.2}
                frame={419299.46600032836}
                scale={1}
                colors={['#CCB6E6', '#A6B1EC', '#98C8DA']}
                style={{
                  borderRadius: 'calc(infinity * 1px)',
                  boxShadow: '#00000033 0px 0px 4px 1px',
                  height: '80px',
                  opacity: '100%',
                  rotate: '0deg',
                  width: '80px',
                }}
                className='absolute left-1/2 -translate-x-1/2 top-0 w-20 h-20 border border-background'
              />
            </button>
            <span className='text-xs mt-12.5 text-center'>quick relief</span>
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
