import type { Metadata } from 'next'
import { Work_Sans } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'
import { AppDesignWrapper } from '@/components/app-wrapper/AppDesignWrapper'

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
      <body className={`bg-color-main ${workSans.variable} font-sans antialiased min-h-full h-full text-foreground`}>
        <AppDesignWrapper>
          <main>{children}</main>
        </AppDesignWrapper>
        <Toaster />
      </body>
    </html>
  )
}
