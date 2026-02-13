'use client'

export const dynamic = 'force-dynamic'

import { Suspense } from 'react'
import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  useExerciseTracking,
  type AnxietyLevel as TrackingLevel,
} from '@/app/hooks/useExerciseTracking'
import AnxietyCheck from '@/components/anxiety-level/AnxietyCheck'
import { AnxietyLevel } from '@/components/anxiety-level/AnxietyCard'
import { FixedButton } from '@/components/ui-components/FixedButton'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'

function AnxietyLevelContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { saveSession } = useExerciseTracking()

  const [selected, setSelected] = useState<AnxietyLevel | null>(null)
  const [saving, setSaving] = useState(false)

  const nextRoute = searchParams.get('next') || '/'
  const fromContext = searchParams.get('from') || 'general'

  const measurementType = searchParams.get('type') as 'before' | 'after' | null
  const exerciseId = searchParams.get('exerciseId')
  const exerciseName = searchParams.get('exerciseName')

  const convertToTrackingLevel = (
    anxietyLevel: AnxietyLevel
  ): TrackingLevel => {
    let levelString: string

    if (typeof anxietyLevel.level === 'number') {
      const numberToString: Record<number, string> = {
        1: 'very low',
        2: 'low',
        3: 'moderate',
        4: 'high',
        5: 'very high',
      }
      levelString = numberToString[anxietyLevel.level] || 'moderate'
    } else {
      levelString = String(anxietyLevel.level).toLowerCase()
    }

    const mapping: Record<string, TrackingLevel> = {
      'very low': 'very-low',
      low: 'low',
      moderate: 'moderate',
      high: 'high',
      'very high': 'very-high',
    }

    return mapping[levelString] || 'moderate'
  }

  const handleContinue = async () => {
    if (!selected || saving) return

    setSaving(true)

    try {
      if (measurementType === 'before') {
        const trackingLevel = convertToTrackingLevel(selected)

        const beforeData = {
          level: trackingLevel,
          timestamp: new Date().toISOString(),
          exerciseId: exerciseId || 'unknown',
          exerciseName: exerciseName || 'Exercise',
          context: fromContext,
        }

        sessionStorage.setItem('exercise_before', JSON.stringify(beforeData))
        console.log('✅ Saved BEFORE data:', beforeData)

        router.push(nextRoute)
      } else if (measurementType === 'after') {
        const beforeDataStr = sessionStorage.getItem('exercise_before')

        if (!beforeDataStr) {
          console.error('❌ No BEFORE data found')
          router.push(nextRoute)
          return
        }

        const beforeData = JSON.parse(beforeDataStr)
        const trackingLevel = convertToTrackingLevel(selected)

        await saveSession({
          exerciseId: beforeData.exerciseId,
          exerciseName: beforeData.exerciseName,
          beforeLevel: beforeData.level,
          afterLevel: trackingLevel,
          context: beforeData.context,
        })

        console.log('✅ Session saved successfully!')

        sessionStorage.removeItem('exercise_before')
        router.push(nextRoute)
      } else {
        const records = JSON.parse(
          localStorage.getItem('anxiety_records') || '[]'
        )
        records.push({
          level: selected.level,
          levelId: selected.id,
          timestamp: new Date().toISOString(),
          context: fromContext,
        })
        localStorage.setItem('anxiety_records', JSON.stringify(records))

        router.push(nextRoute)
      }
    } catch (error) {
      console.error('❌ Error saving:', error)
      alert('Error saving data. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const getTitle = () => {
    if (measurementType === 'before') {
      return `how do you feel before ${exerciseName || 'the exercise'}?`
    }
    if (measurementType === 'after') {
      return `how do you feel after ${exerciseName || 'the exercise'}?`
    }
    return 'how are you feeling now?'
  }

  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='flex-shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={<h1 className='title mb-5'>{getTitle()}</h1>}
        />
      </div>

      <div className='flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-6 mt-20'>
        <AnxietyCheck selectedLevel={selected} onSelectLevel={setSelected} />

        {measurementType === 'before' && (
          <div className='mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800'>
            <p className='font-medium'>📝 Before Exercise</p>
            <p>We'll check again after you complete the exercise</p>
          </div>
        )}

        {measurementType === 'after' && (
          <div className='mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800'>
            <p className='font-medium'>✅ After Exercise</p>
            <p>Let us know how you're feeling now</p>
          </div>
        )}
      </div>

      <div className='flex-shrink-0 sticky bottom-0'>
        <FixedButton onClick={handleContinue} disabled={!selected || saving}>
          {saving ? 'saving...' : 'continue'}
        </FixedButton>
      </div>
    </div>
  )
}

export default function AnxietyLevelPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <AnxietyLevelContent />
    </Suspense>
  )
}
