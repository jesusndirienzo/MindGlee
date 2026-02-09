import Link from 'next/link'
import { signOut } from '@/app/(user-pages)/login/actions'
import { BackButton } from '@/components/ui-components/BackButton'
import PageLayout from '@/components/page-layout/PageLayout'
import { Button } from '@/components/ui/button'
import { FixedButton } from '@/components/ui-components/FixedButton'

export default function Settings() {
  return (
    <div className='flex flex-col items-center min-h-[85vh] text-label text-bold font-semibold text-black/70'>
      <PageLayout
        leftComponent={<BackButton />}
        title={
          <div className='px-4 sm:px-6'>
            <h1 className='title'>settings</h1>
          </div>
        }
      ></PageLayout>

      <div className='flex flex-col gap-16 items-center w-full font-semibold text-black/70 font-size[11px] mt-12'>
        <Link href='/settings/dimensions' className='text-black/70'>
          your dimensions
        </Link>
        <Link href='/profile' className='text-black/70'>
          profile
        </Link>
        <Link href='/settings/account'>account</Link>
        <Link href='/settings/notifications'>notifications</Link>
      </div>

      <div className='mt-auto mb-4 w-3/4 max-w-sm'>
        <form>
          <FixedButton formAction={signOut} type='submit'>
            sign out
          </FixedButton>
        </form>
      </div>
    </div>
  )
}
