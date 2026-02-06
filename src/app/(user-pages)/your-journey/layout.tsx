'use client'

import { BackButton } from '@/components/ui/BackButton'
import { MoodTrigger } from '@/components/ui/MoodTrigger'
import { ReactNode } from 'react'

export default function YourJourneyLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className='relative min-h-screen'>
      <header className='flex flex-row justify-between items-center'>
        <BackButton />
        <MoodTrigger />
      </header>

      {children}
    </div>
  )
}
