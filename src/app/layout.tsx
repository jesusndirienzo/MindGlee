import type { Metadata } from 'next'
import { Work_Sans } from 'next/font/google'
import './globals.css'
import { AppDesignWrapper } from '@/components/app-wrapper/AppDesignWrapper'
import PageLayout from '@/components/page-layout/PageLayout'

const workSans = Work_Sans({
  variable: '--font-work-sans',
  subsets: ['latin'],
})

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
        <AppDesignWrapper>
          <main>{children}</main>
        </AppDesignWrapper>
      </body>
    </html>
  )
}
