'use client'

import { useState } from 'react'
import AnxietySlider from './AnxietySlider'
import { createQuickReliefLog } from '@/app/actions/quick-relief'
import { useRouter } from 'next/navigation'
import { AssessmentType } from './types'
import { FixedButton } from '../ui-components/FixedButton'
export default function QuickReliefContainer({ isUser }: { isUser: boolean }) {
  const [isLoading, setIsLoading] = useState(false)
  const [anxietyLevel, setAnxietyLevel] = useState<number[]>([1])

  const router = useRouter()

  const handleStart = async () => {
    setIsLoading(true)
    try {
      // You may want to pass reason and minutes, but for now just pass anxietyLevel
      const result = await createQuickReliefLog(
        '',
        0,
        AssessmentType[anxietyLevel[0]].value
      )

      if (result.success) {
        //        router.push(`/quick-relief/exercise/${result.data?.id}`)
        router.push(`/breathing-exercise`)
      } else {
        alert(result.error)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }

    if (!isUser) {
      router.push('/breathing-exercise')
    }
  }

  return (
    <div className='flex-1 flex flex-col justify-start space-y-2 pb-20'>
      <AnxietySlider
        value={anxietyLevel}
        isUser={isUser}
        isComplete={isComplete}
        onChange={(val: number[]) => {
          setAnxietyLevel(val)
        }}
      />
      <div className='fixed left-0 right-0 bottom-15 px-4 flex justify-center'>
        <FixedButton onClick={handleStart} disabled={isLoading}>
          {isLoading ? 'starting...' : 'continue'}
        </FixedButton>
      </div>
    </div>
  )
}
