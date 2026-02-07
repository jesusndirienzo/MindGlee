'use client'

import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { createClient } from '@/utils/supabase/client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function AuthForm() {
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session) {
        const origin = window.location.origin
        window.location.href = `${origin}/auth/callback?next=/`
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase, router])

  return (
    <Auth
      supabaseClient={supabase}
      appearance={{
        theme: ThemeSupa,
        className: {
          container: 'flex gap-3',
          button:
            'w-full py-4 border !border-black !rounded-full text-sm font-medium hover:!bg-gray-50 transition-all !bg-white !text-black h-auto',
          input:
            'w-full px-6 py-4 !rounded-full !border !border-gray-100 !bg-white placeholder:!text-gray-300 focus:!outline-none focus:!border-gray-300 transition-all h-auto',
          label: 'hidden',
          anchor: 'mt-4 text-xs !text-black hover:underline text-center block',
          divider: 'hidden',
        },
      }}
      localization={{
        variables: {
          sign_in: {
            email_label: 'email',
            password_label: 'password',
            button_label: 'Log in',
            social_provider_text: 'Continue with {{provider}}',
            link_text: 'I already have an account',
            email_input_placeholder: 'email',
            password_input_placeholder: 'password',
          },
          sign_up: {
            email_label: 'email',
            password_label: 'password',
            button_label: 'create an account',
            social_provider_text: 'continue with {{provider}}',
            link_text: "I don't have an account",
            email_input_placeholder: 'email',
            password_input_placeholder: 'password',
          },
        },
      }}
      theme='default'
      // providers={['google', 'apple']} not working in local development and can't change supabase authorisation settings
      redirectTo={`${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`}
    />
  ) 
}
