'use client'

import { useState } from 'react'
import AnxietyInput from '../quick-relief/AnxietyInput'
import TimeSlider from '../quick-relief/TimeSlider'
import { Button } from '@/components/ui/button'
import { createQuickReliefLog } from '@/app/actions/quick-relief'
import { useRouter } from 'next/navigation'

export default function QuickReliefContainer() {
  const [reason, setReason] = useState('')
  const [minutes, setMinutes] = useState<number[]>([5])
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()

  const handleStart = async () => {
    if (!reason.trim()) return

    setIsLoading(true)
    try {
      const result = await createQuickReliefLog(reason, minutes[0])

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
    <div className='flex-1 flex flex-col justify-center space-y-16 pb-40'>
      <AnxietyInput value={reason} onChange={setReason} />

      <TimeSlider value={minutes} onChange={setMinutes} />

      <div className='w-full'>
        <Button
          onClick={handleStart}
          disabled={isLoading || !reason.trim()}
          variant='outline'
          className='w-full h-14 rounded-full border-black text-slate-800 text-lg font-normal hover:bg-slate-50 transition-all active:scale-[0.98]'
        >
          {isLoading ? 'starting...' : 'start'}
        </Button>
      </div>
    </div>
  )
}
