'use client'

import Link from 'next/link'
import { Button } from '../ui/button'

export default function GuestCTA() {
  return (
    <div className='flex flex-col items-center'>
      <p className='body text-center mb-12 mt-5 subtitle text-white'>
        join <strong className='font-black'>MindGlee</strong> to unlock your
        personalized wellness journey
      </p>
      <div className='flex flex-col gap-4'>
        <Link href='/login?view=sign_up'>
          <Button variant='outline' className='body border-2 rounded-full'>
            start your journey
          </Button>
        </Link>
      </div>
    </div>
  )
}
