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
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN') {
        router.push('/')
        router.refresh()
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase, router])

  return (
    <Auth
      supabaseClient={supabase}
      appearance={{
        theme: ThemeSupa,
        variables: {
          default: {
            colors: {
              brand: 'transparent',
              brandAccent: 'transparent',
              inputText: 'inherit',
              inputBackground: 'transparent',
              inputBorder: '#e4e4e7', // zinc-200
              inputBorderFocus: '#a1a1aa', // zinc-400
              inputBorderHover: '#d4d4d8', // zinc-300
            },
            space: {
              buttonPadding: '12px 16px',
              inputPadding: '12px 16px',
            },
            radii: {
              borderRadiusButton: '9999px', // Pill shape for mobile friendliness
              inputBorderRadius: '12px',
            },
            fontSizes: {
              baseInputSize: '16px', // Prevents zoom on mobile
            },
          },
        },
        className: {
          button:
            'bg-[linear-gradient(270deg,#F2A7B5,#D99CD5,#A496D9,#82A8D9,#BDDEF2,#F9D0B7)] bg-[length:200%_200%] animate-flow !text-white border-0 font-medium hover:opacity-90 transition-opacity shadow-lg shadow-pink-200/50',
          input:
            'bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-800 transition-all',
          container: 'gap-4',
          divider: 'bg-zinc-200 dark:bg-zinc-800',
          label: 'text-zinc-600 dark:text-zinc-400 font-medium',
          anchor:
            'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors underline-offset-4',
        },
      }}
      theme='default' // Using default light theme base, styled to be minimal
      providers={['google']}
      redirectTo='http://localhost:3000/auth/callback'
    />
  )
}
