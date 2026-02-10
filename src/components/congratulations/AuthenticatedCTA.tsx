'use client'

import Link from 'next/link'
import { Button } from '../ui/button'

export default function AuthenticatedCTA() {
  return (
    <div className='flex flex-col items-center'>
      <p className='secondary text-center'>
        ready to continue your welness journey?
      </p>
      <Link href='/login'>
        <Button
          variant='outline'
          className='rounded-full w-[320px] h-[50px] secondary mt-8'
        >
          continue
        </Button>
      </Link>
    </div>
  )
}
