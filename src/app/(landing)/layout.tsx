'use client'

import AnimatedImageBackground from '@/components/AnimatedImageBackground'

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AnimatedImageBackground className='min-h-screen w-full'>
      {children}
    </AnimatedImageBackground>
  )
}
