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
            <h1 className='title'>your account</h1>
          </div>
        }
        children={
          <div className='flex flex-col gap-10'>
            {user && (
              <p>
                you are logged in as:
                <br />
                <span className='font-bold'>{user.email}</span>
              </p>
            )}
            <ChangeAccountInfo />
          </div>
        }
      ></PageLayout>
    </div>
  )
}
