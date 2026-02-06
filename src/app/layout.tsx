import type { Metadata } from 'next'
import { Work_Sans } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'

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
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body
        className={`${workSans.variable} font-sans antialiased min-h-full h-full text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  )
}
