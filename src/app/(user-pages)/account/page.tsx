import { ChangeAccountInfo } from '@/components/ChangeAccountInfo'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

export default async function Account() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <div className='container mx-auto px-4 py-8 max-w-4xl'>
      <h1 className='text-3xl font-bold mb-6'>Your account</h1>
      {user && (
        <p className='my-4'>
          Logged in as: <span className='font-bold'>{user.email}</span>
        </p>
      )}
      <ChangeAccountInfo />
    </div>
  )
}
