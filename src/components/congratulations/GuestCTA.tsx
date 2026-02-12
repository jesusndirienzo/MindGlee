'use client'

import Link from 'next/link'
import { Button } from '../ui/button'

export default function GuestCTA() {
  return (
    <div className='flex flex-col items-center'>
      <p className='body text-center mb-12 mt-5'>
        join MindGlee to unlock your personalized wellness journey
      </p>
      <div className='flex flex-col gap-4'>
        <Link href='/login?view=sign_up'>
          <Button variant='outline' className='body border-2 rounded-full'>
            start your journey
          </Button>
        </Link>
        <Link href='/login'>
          <Button variant='whiteLink' className='secondary'>
            already have an account? log in
          </Button>
        </Link>
      </div>
    </div>
  )
}
