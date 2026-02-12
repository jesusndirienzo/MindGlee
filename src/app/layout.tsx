import type { Metadata } from 'next'

import './globals.css'
import { Toaster } from 'sonner'
import { AppDesignWrapper } from '@/components/app-wrapper/AppDesignWrapper'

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
      <body className='h-screen overflow-hidden bg-color-main'>
        <AppDesignWrapper>
          <main>{children}</main>
        </AppDesignWrapper>
        <Toaster />
      </body>
    </html>
  )
}
