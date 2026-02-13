'use client'

import Link from 'next/link'
import { Button } from '../ui/button'

export default function AuthenticatedCTA() {
  return (
    <div className='flex flex-col items-center'>
      <p className='text-center body'>
        ready to continue your wellness journey?
      </p>
      <Link href='/login'>
        <Button
          variant='outline'
          className='rounded-full border-2 w-[320px] h-[50px] body mt-8 drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]'
        >
          continue
        </Button>
      </Link>
    </div>
  )
}
