'use client'

import { useState } from 'react'
import AnxietySlider from './AnxietySlider'
import { createQuickReliefLog } from '@/app/actions/quick-relief'
import { useRouter } from 'next/navigation'
import { AssessmentType } from './types'
import { FixedButton } from '../ui-components/FixedButton'
import PageLayout from '../page-layout/PageLayout'
import { BackButton } from '../ui-components/BackButton'
import { AnxietyLevelCard } from '../ui-components/AnxietyLevelCard'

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
    <div>
      <div>
        <PageLayout
          leftComponent={
            !isComplete ? (
              <BackButton fallbackRoute={isUser ? '/your-journey' : '/'} />
            ) : null
          }
          title={
            <div className='px-4 sm:px-6'>
              <h1 className='title'>how are you feeling now?</h1>
            </div>
          }
        />
        <AnxietyLevelCard emoji='1' description='everything is a-ok!' />
        <FixedButton onClick={handleStart} disabled={isLoading}>
          {isLoading ? 'starting...' : 'continue'}
        </FixedButton>
      </div>
    </div>
  )
}
