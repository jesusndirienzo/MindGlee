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
    <main>
      <header>{/* fallbackRoute='/your-journey'  */}</header>
      <QuickReliefContainer isUser={!!user} isComplete={isComplete} />
    </main>
  )
}
