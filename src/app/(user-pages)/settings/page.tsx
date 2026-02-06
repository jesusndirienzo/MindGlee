import Link from 'next/link'
import { signOut } from '@/app/(user-pages)/login/actions'
import { Button } from '@/components/ui-shadcn/button'

export default function Settings() {
  return (
    <div className='flex flex-col items-center min-h-[85vh] text-label text-bold font-semibold text-black/70'>
      <h1 className='text-2xl text-center pt-16 pb-8 font-semibold'>
        settings
      </h1>

      <div className='flex flex-col gap-16 items-center w-full font-semibold text-black/70 font-size[11px] mt-12'>
        <Link href='/profile' className='text-black/70'>
          your profile
        </Link>
        <Link href='/dimensions' className='text-black/70'>
          your dimensions
        </Link>
        <Link href='/account'>account</Link>
        <Link href='/notifications'>notifications</Link>
      </div>

      <div className='mt-auto mb-4 w-3/4 max-w-sm'>
        <form>
          <Button
            formAction={signOut}
            className='w-full rounded-full font-semibold'
          >
            sign out
          </Button>
        </form>
      </div>
    </div>
  )
}
