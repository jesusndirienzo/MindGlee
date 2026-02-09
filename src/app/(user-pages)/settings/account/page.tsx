import { ChangeAccountInfo } from '@/components/ChangeAccountInfo'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'
import { getAuthenticatedUser } from '@/lib/auth'

export default async function Account() {
  const user = await getAuthenticatedUser()

  return (
    <div>
      <PageLayout
        leftComponent={<BackButton />}
        title={
          <div className='px-4 sm:px-6'>
            <h1 className='title'>account</h1>
          </div>
        }
        children={
          <div className='flex flex-col gap-8'>
            {/* Account Info Form */}
            <ChangeAccountInfo />

            {/* Email Section */}
            {user && (
              <div className='space-y-2 text-center'>
                <p className='body lowercase'>email</p>
                <p className='secondary-black'>{user.email}</p>
              </div>
            )}

            {/* Danger Zone */}
            <div>
              <h2 className='body lowercase mb-2 text-center'>
                account actions
              </h2>
              <p className='secondary text-gray-500 text-center'>
                change password
              </p>
            </div>
          </div>
        }
      />
    </div>
  )
}
