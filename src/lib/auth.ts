import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

/** Fetches the user or returns null if unauthenticated */
export async function getAuthenticatedUser() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return null
  }

  return user
}

/** Fetches user and automatically redirects to login if not found */
export async function requireUser() {
  const user = await getAuthenticatedUser()
  if (!user) {
    redirect('/login')
  }
  return user
}
