'use client'

import AnimatedGradientBackground from '@/components/AnimatedGradientBackground'
export default function LandingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AnimatedGradientBackground className='min-h-screen w-full'>
      {children}
    </AnimatedGradientBackground>
  )
}
