'use client'

import Link from 'next/link'
import { Button } from '../ui/button'

export default function AuthenticatedCTA() {
  return (
    <div className='flex flex-col items-center gap-4 animate-fade-in'>
      <p className='secondary text-center'>
        Ready to continue your wellness journey?
      </p>
      <Link href='/login'>
        <Button variant='outline'>Continue Your Journey</Button>
      </Link>
    </div>
  )
}
