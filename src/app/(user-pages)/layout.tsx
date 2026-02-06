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
      <div className='h-screen flex flex-col'>
        {user && <NavBar />}

        <main className='flex-1 overflow-y-auto'>
          <div className='px-6 py-10'>{children}</div>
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
