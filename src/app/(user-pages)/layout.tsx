import { NavBar } from '@/components/layout/navbar'
import { MoodProvider } from '@/contexts/MoodContext'
import { getAuthenticatedUser } from '@/lib/auth'

export default async function ProfilePagesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getAuthenticatedUser()
  return (
    <MoodProvider>
      <div className='min-h-screen flex flex-col'>
        {user && <NavBar />}
        <main className='flex-1 container mx-auto px-4 max-w-4xl pt-10'>
          {children}
        </main>
        <footer className='border-t py-6 mt-auto hidden md:block'>
          <div className='container mx-auto px-4 text-center text-sm text-muted-foreground'>
            © 2026 MindGlee. All rights reserved.
          </div>
        </footer>
      </div>
    </MoodProvider>
  )
}
