import Link from 'next/link'
import { signOut } from '@/app/(user-pages)/login/actions'
import { BackButton } from '@/components/ui-components/BackButton'
import PageLayout from '@/components/page-layout/PageLayout'
import { Button } from '@/components/ui/button'
import { FixedButton } from '@/components/ui-components/FixedButton'

export default function Settings() {
  return (
    <div className='flex flex-col'>
      <PageLayout
        leftComponent={<BackButton />}
        title={<h1>settings</h1>}
      ></PageLayout>

      <div className='flex flex-col gap-16 items-center w-full font-semibold text-black/70 font-size[11px] mt-12'>
        <Link href='/settings/dimensions' className='body'>
          your dimensions
        </Link>
        <Link href='/settings/account' className='body'>
          account
        </Link>
        <Link href='/settings/notifications' className='body'>
          notifications
        </Link>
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
