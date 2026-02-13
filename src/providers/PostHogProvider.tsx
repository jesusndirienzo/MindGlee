'use client'

import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY

    const posthogHost = '/api/posthog'

    console.log(
      '🔑 PostHog Key:',
      posthogKey ? `${posthogKey.slice(0, 10)}...` : 'MISSING'
    )
    console.log('🌐 PostHog Host:', posthogHost)

    if (!posthogKey) {
      console.error('❌ PostHog: NEXT_PUBLIC_POSTHOG_KEY not found')
      return
    }

    if (typeof window !== 'undefined') {
      try {
        console.log('🚀 Initializing PostHog with proxy...')

        posthog.init(posthogKey, {
          api_host: posthogHost,
          ui_host: 'https://app.posthog.com',
          capture_pageview: false,
          capture_pageleave: true,
          persistence: 'localStorage',
          autocapture: false,
          loaded: (ph) => {
            console.log('✅ PostHog loaded via proxy!')
          },
        })
      } catch (error) {
        console.error('❌ PostHog init failed:', error)
      }
    }
  }, [])

  return <PHProvider client={posthog}>{children}</PHProvider>
}

export function PostHogPageView(): null {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (pathname && posthog.__loaded) {
      try {
        let url = window.origin + pathname
        if (searchParams && searchParams.toString()) {
          url = url + `?${searchParams.toString()}`
        }

        console.log('📄 Capturing pageview:', url)

        posthog.capture('$pageview', {
          $current_url: url,
        })

        console.log('✅ Pageview captured')
      } catch (error) {
        console.error('❌ PostHog pageview failed:', error)
      }
    }
  }, [pathname, searchParams])

  return null
}
