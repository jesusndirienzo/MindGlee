import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import prisma from '@/lib/prisma'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // if "next" is in param, use it as the redirect URL
  const next = searchParams.get('next') ?? '/'
  const forwardedHost = request.headers.get('x-forwarded-host') // original origin before load balancer
  const finalOrigin = `https://${forwardedHost}` || origin

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (error) {
      return NextResponse.redirect(`${finalOrigin}/auth/auth-code-error`)
    }
  }

  // Check for session (whether from code exchange or existing cookie)
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    console.log('Checking user in DB:', user.id)
    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
    })
    console.log('DB User found:', dbUser)

    if (!dbUser) {
      console.log(
        'User not found in DB. Creating new user and redirecting to onboarding.'
      )
      await prisma.user.create({
        data: {
          id: user.id,
          email: user.email!,
        },
      })
      return NextResponse.redirect(`${finalOrigin}/onboarding/about-you`)
    } else if (!dbUser.name) {
      console.log('User found but name is missing. Redirecting to onboarding.')
      return NextResponse.redirect(`${finalOrigin}/onboarding/about-you`)
    }

    // User is fully onboarded, proceed to next
    const isLocalEnv = process.env.NODE_ENV === 'development'
    if (isLocalEnv) {
      return NextResponse.redirect(`${finalOrigin}${next}`)
    } else if (forwardedHost) {
      return NextResponse.redirect(`https://${forwardedHost}${next}`)
    } else {
      return NextResponse.redirect(`${finalOrigin}${next}`)
    }
  }

  // No user found, and no code to exchange
  return NextResponse.redirect(`${finalOrigin}/login`)
}
