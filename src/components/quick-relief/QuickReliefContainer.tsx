'use client'

import { useState } from 'react'
import AnxietySlider from './AnxietySlider'
import { Button } from '@/components/ui/button'
import { createQuickReliefLog } from '@/app/actions/quick-relief'
import { useRouter } from 'next/navigation'
import { AssessmentType } from './types'
export default function QuickReliefContainer() {
  const [isLoading, setIsLoading] = useState(false)
  const [anxietyLevel, setAnxietyLevel] = useState<number[]>([1])
  const [hasInteracted, setHasInteracted] = useState(false)

  const router = useRouter()

  const handleStart = async () => {

    setIsLoading(true)  
    try {
      // You may want to pass reason and minutes, but for now just pass anxietyLevel
      const result = await createQuickReliefLog('', 0, AssessmentType[anxietyLevel[0]].value)

      if (result.success) {
        router.push(`/quick-relief/exercise/${result.data?.id}`)
      } else {
        alert(result.error)
      }
    } catch (error) {
      alert(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex-1 flex flex-col justify-start space-y-2 pb-20'>
      <AnxietySlider value={anxietyLevel} onChange={(val: number[]) => {
        setAnxietyLevel(val)
        setHasInteracted(true)
      }} />
      <div className='fixed left-0 right-0 bottom-15 px-4 flex justify-center'>
        <Button
          onClick={handleStart}
          disabled={isLoading || !hasInteracted}
          variant='outline'
          className='w-full h-14 rounded-full border-black text-slate-800 text-lg font-normal hover:bg-slate-50 transition-all active:scale-[0.98]'
        >
          {isLoading ? 'starting...' : 'continue'}
        </Button>
      </div>
    </div>
  )
}
