import { BackButton } from '@/components/ui-components/BackButton'
import QuickReliefContainer from '@/components/quick-relief/QuickReliefContainer'

export default function QuickReliefPage() {
  return (
    <main className='flex flex-col min-h-screen w-full max-w-md mx-auto px-6 py-12'>
      <header className='w-full mb-8 flex justify-start'>
        <BackButton />
        {/* fallbackRoute='/your-journey'  */}
      </header>
      <QuickReliefContainer />
    </main>
  )
}
