'use client'

import AnimatedGradientBackground from '@/components/AnimatedGradientBackground'
export default function LandingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {/* <style>{`body { background-color: #90caee; }`}</style> */}

      <AnimatedGradientBackground className='min-h-screen w-full'>
        {children}
      </AnimatedGradientBackground>
    </>
  )
}
