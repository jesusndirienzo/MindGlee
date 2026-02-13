import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'sonner'
import { AppDesignWrapper } from '@/components/app-wrapper/AppDesignWrapper'
import { PostHogProvider, PostHogPageView } from '@/providers/PostHogProvider'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'MindGlee',
  description: 'A mental wellness application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='es'>
      <body className='bg-color-main h-screen overflow-hidden'>
        <PostHogProvider>
          <Suspense fallback={null}>
            <PostHogPageView />
          </Suspense>
          <AppDesignWrapper>
            <main>{children}</main>
          </AppDesignWrapper>
          <Toaster />
        </PostHogProvider>
      </body>
    </html>
  )
}
