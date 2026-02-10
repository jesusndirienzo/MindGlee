'use client'

import Link from 'next/link'
import { Button } from '../ui/button'

export default function GuestCTA() {
  return (
    <div className='flex flex-col items-center animate-fade-in'>
      <p className='secondary text-center mb-12'>
        Join MindGlee to unlock your personalized wellness journey
      </p>
      <div className='flex flex-col gap-4'>
        <Link href='/login'>
          <Button variant='outline'>Start Your Journey</Button>
        </Link>
        <Link href='/login'>
          <Button variant='whiteLink'>Already have an account? Log in</Button>
        </Link>
      </div>
    </div>
  )
}
