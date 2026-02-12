'use client'

import { useState } from 'react'
import AnxietySlider from './AnxietySlider'
import { createQuickReliefLog } from '@/app/actions/quick-relief'
import { useRouter } from 'next/navigation'
import { AssessmentType } from './types'
import { FixedButton } from '../ui-components/FixedButton'

export default function QuickReliefContainer({
  isUser,
  isComplete,
}: {
  isUser: boolean
  isComplete: boolean
}) {
  const [isLoading, setIsLoading] = useState(false)
  const [anxietyLevel, setAnxietyLevel] = useState<number[]>([1])

  const router = useRouter()

  const handleStart = async () => {
    if (isComplete) {
      router.push('/congratulations')
      return
    }

    setIsLoading(true)
    try {
      const result = await createQuickReliefLog(
        '',
        0,
        AssessmentType[anxietyLevel[0]].value
      )

      if (result.success) {
        router.push(`/quick-relief/exercises`)
      } else {
        alert(result.error)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }

    if (!isComplete) {
      router.push('/quick-relief/exercises')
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
