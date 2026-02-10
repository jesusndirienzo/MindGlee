import QuickReliefContainer from '@/components/quick-relief/QuickReliefContainer'
import { getAuthenticatedUser } from '@/lib/auth'

export default async function QuickReliefPage({
  searchParams,
}: {
  searchParams: Promise<{ complete?: string }>
}) {
  const user = await getAuthenticatedUser()
  const { complete } = await searchParams
  const isComplete = complete === 'true'

  return (
    <main className='flex flex-col min-h-screen w-full max-w-md mx-auto px-6 py-12'>
      <header className='w-full mb-8 flex justify-start'>
        {/* fallbackRoute='/your-journey'  */}
      </header>
      <QuickReliefContainer isUser={!!user} isComplete={isComplete} />
    </main>
  )
}
