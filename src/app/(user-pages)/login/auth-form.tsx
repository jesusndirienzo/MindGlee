'use client'

import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { createClient } from '@/utils/supabase/client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'
import AnimatedGradientBackground from '@/components/AnimatedGradientBackground'

export default function AuthForm() {
  const supabase = createClient()
  const router = useRouter()
  const [view, setView] = useState<'sign_in' | 'sign_up'>('sign_in')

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

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const button = document.querySelector('button[type="submit"]')
      if (button) {
        const buttonText = button.textContent?.toLowerCase() || ''
        if (buttonText.includes('sign up') || buttonText.includes('create')) {
          setView('sign_up')
        } else if (
          buttonText.includes('log in') ||
          buttonText.includes('login')
        ) {
          setView('sign_in')
        }
      }
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <AnimatedGradientBackground>
        <PageLayout
          className='right-4 !bg-transparent'
          leftComponent={
            <BackButton
              fallbackRoute='/'
              className='!border-white !text-white hover:!bg-white/10 drop-shadow-md'
            />
          }
          title={
            <div className='text-center mb-8'>
              <h1 className='title mb-3 bg-transparent text-white text-shadow-md/20'>
                {view === 'sign_in' ? 'login' : 'create an account'}
              </h1>
              <p className='subtitle text-white'>
                {view === 'sign_in' ? '' : 'to get personalized experience'}
              </p>
            </div>
          }
        ></PageLayout>
        <Auth
          supabaseClient={supabase}
          appearance={{
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  defaultButtonBackground: 'white',
                  inputBackground: 'transparent',
                  inputBorder: 'white',
                  inputText: 'white',
                  anchorTextColor: 'white',
                  messageText: 'white',
                  dividerBackground: 'white',
                  inputPlaceholder: 'white',
                },
              },
            },
            className: {
              container: 'flex gap-3',
              button:
                'w-full py-4 border !border-white !rounded-full font-medium transition-all !text-black h-auto placeholder:!text-base !bg-color-main shadow-md/20',
              input:
                'w-full !bg-white/5 px-6 py-4 !rounded-full !border !bg-transparent placeholder:!text-white/90 focus:!outline-none focus:!border-white transition-all h-auto text-shadow-md/20 !border-white',
              label: 'hidden',
              anchor:
                'mt-2 !text-base !no-underline !text-white hover:underline text-center block text-shadow-sm/15',
              divider: 'hidden',
            },
          }}
          localization={{
            variables: {
              sign_in: {
                email_label: '',
                password_label: '',
                button_label: 'log in',
                social_provider_text: 'continue with {{provider}}',
                link_text: 'I already have an account',
                email_input_placeholder: 'email',
                password_input_placeholder: 'password',
              },
              sign_up: {
                email_label: '',
                password_label: '',
                button_label: 'create an account',
                social_provider_text: 'continue with {{provider}}',
                link_text: "I don't have an account",
                email_input_placeholder: 'email',
                password_input_placeholder: 'password',
              },
            },
          }}
          // theme='default'
          providers={['google', 'apple']}
          redirectTo={`${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`}
        />
      </AnimatedGradientBackground>
    </>
  )
}
