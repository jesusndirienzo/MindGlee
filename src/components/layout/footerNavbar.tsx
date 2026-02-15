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
    router.push('/quick-relief/exercises')
  }

  return (
    <footer className='sticky bottom-0 left-0 right-0 bg-color-main'>
      <div className=' relative'>
        {/* Separator line - intersects circle center */}
        <Separator className='absolute top-8' />

        {/* Navigation items */}
        <nav className='flex justify-around items-end pb-10 relative'>
          {/* Left nav item - conditional */}
          {isJourneyPage ? (
            <NavItem href='/profile' icon={CircleUserRound} label='profile' />
          ) : (
            <NavItem
              href='/your-journey'
              icon={ChartNoAxesColumnIncreasing}
              label='journey'
              className='mt-4'
            />
          )}

          {/* Center circle button */}
          <div className='flex flex-col items-center'>
            <button
              onClick={handleQuickReliefClick}
              className='relative -mb-12 cursor-pointer'
              aria-label='quick relief'
            >
              <MeshGradient
                speed={0.4}
                distortion={1}
                swirl={0.2}
                frame={419299.46600032836}
                scale={1}
                colors={['#A6B1EC', '#98C8DA', '#9DDDD1']}
                className='w-[70px] h-[70px] rounded-full shadow-md border border-background'
              />
            </button>
            <span className='text-xs text-center mt-[54px]'>quick relief</span>
          </div>

          {/* Right nav item */}
          <NavItem
            href='/settings'
            icon={Settings}
            label='settings'
            className='mt-4'
          />
        </nav>
      </div>
    </footer>
  )
}

interface NavItemProps {
  href: string
  icon: React.ComponentType<{ size: number; strokeWidth: number }>
  label: string
  className?: string
}

function NavItem({ href, icon: Icon, label, className = '' }: NavItemProps) {
  return (
    <Link
      href={href}
      className={`flex flex-col items-center gap-1 ${className}`}
    >
      <Icon size={25} strokeWidth={1} />
      <span className='text-xs'>{label}</span>
    </Link>
  )
}
