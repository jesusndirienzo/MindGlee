import Link from 'next/link'
import { signOut } from '@/app/(user-pages)/login/actions'
import { BackButton } from '@/components/ui-components/BackButton'
import PageLayout from '@/components/page-layout/PageLayout'
import { FixedButton } from '@/components/ui-components/FixedButton'

export default function Settings() {
  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='shrink-0'>
        <PageLayout leftComponent={<BackButton />} title={<h1>settings</h1>} />
      </div>

      <div className='mt-20 flex-1 overflow-y-auto overflow-x-hidden min-h-0'>
        <div className='min-h-full flex'>
          <div className='w-full max-w-md mx-auto space-y-6 relative flex flex-col items-center'>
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
        </div>
      </div>

      <form>
        <FixedButton formAction={signOut} type='submit'>
          sign out
        </FixedButton>
      </form>
    </div>
  )
}
