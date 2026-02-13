'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { BackButton } from '@/components/ui-components/BackButton'
import { ExerciseCard } from '@/components/quick-relief/QuickExercises'
import { FixedButton } from '@/components/ui-components/FixedButton'
import { Button } from '@/components/ui/button'
import PageLayout from '@/components/page-layout/PageLayout'
import { Leaf, Music, Sparkles, Brain } from 'lucide-react'

export interface Exercise {
  id: string
  name: string
  description?: string
  icon: React.ReactNode
}

// Mock Up
export const exercises: Exercise[] = [
  {
    id: 'breathing-4-4-4-4',
    name: 'deep breathing',
    description: 'Meditation and breathing exercises',
    icon: <Leaf className='w-5 h-5 text-white' />,
  },
  {
    id: 'exercise-2',
    name: 'Exercise 2',
    description: 'Music and sound therapy',
    icon: <Music className='w-5 h-5 text-white' />,
  },
  {
    id: 'exercise-3',
    name: 'Exercise 3',
    description: 'Quick stretching routine',
    icon: <Sparkles className='w-5 h-5 text-white' />,
  },
  {
    id: 'exercise-4',
    name: 'Exercise 4',
    description: 'Cognitive exercises',
    icon: <Brain className='w-5 h-5 text-white' />,
  },
]

const CARD_COLORS = [
  'bg-violet',
  'bg-indigo',
  'bg-blue',
  'bg-emerald',
  'bg-orange',
  'bg-rose',
]

const DURATIONS = ['1min', '5min', '10min'] as const
type Duration = (typeof DURATIONS)[number]

// 🎯 MUDANÇA: ID do exercício habilitado
const ENABLED_EXERCISE_ID = 'breathing-4-4-4-4'
const ENABLED_DURATION: Duration = '1min'

export interface SelectedExercise {
  id: string
  name: string
  duration: Duration
}

export default function ExerciseSelectPage() {
  const [selectedDuration, setSelectedDuration] =
    useState<Duration>(ENABLED_DURATION)
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(
    ENABLED_EXERCISE_ID
  )

  const router = useRouter()

  const exercisesWithColors = useMemo(() => {
    return exercises.map((exercise, index) => ({
      id: exercise.id,
      name: exercise.name,
      icon: exercise.icon,
      color: CARD_COLORS[index % CARD_COLORS.length],
    }))
  }, [])

  const toggleExercise = (exercise: (typeof exercisesWithColors)[number]) => {
    if (exercise.id === ENABLED_EXERCISE_ID) {
      setSelectedExerciseId((prev) =>
        prev === exercise.id ? exercise.id : exercise.id
      )
    }
  }

  const handleDurationChange = (duration: Duration) => {
    if (duration === ENABLED_DURATION) {
      setSelectedDuration(duration)
    }
  }

  const handleStart = () => {
    if (!selectedExerciseId) return

    // Pegar nome do exercício
    const selectedExercise = exercises.find(
      (ex) => ex.id === selectedExerciseId
    )
    const exerciseName = selectedExercise?.name || 'Exercise'

    // Salvar configuração do exercício em localStorage (para referência)
    localStorage.setItem(
      'selectedExercise',
      JSON.stringify({
        exerciseId: selectedExerciseId,
        duration: selectedDuration,
      })
    )

    console.log('🚀 Starting exercise:', selectedExerciseId)

    // 🎯 MUDANÇA PRINCIPAL: Ir para anxiety check "BEFORE"
    router.push(
      `/anxiety-level?type=before&exerciseId=${selectedExerciseId}&exerciseName=${encodeURIComponent(exerciseName)}&next=/breathing-exercise`
    )
  }

  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={
            <div className='px-4 sm:px-6'>
              <h1 className='title'>select an exercise</h1>
              <p className='secondary text-gray-500 text-sm sm:text-base'>
                how long do you want to spend?
              </p>
            </div>
          }
        ></PageLayout>
      </div>

      <div className='flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-6 pb-40'>
        <div className='w-full max-w-md mx-auto space-y-6'>
          <div className='flex gap-3 justify-center'>
            {DURATIONS.map((duration) => (
              <Button
                key={duration}
                onClick={() => handleDurationChange(duration)}
                disabled={duration !== ENABLED_DURATION}
                variant={selectedDuration === duration ? 'outline' : 'outline'}
                className={`subtitle rounded-full px-6 py-5 font-medium transition-all ${
                  duration === ENABLED_DURATION
                    ? selectedDuration === duration
                      ? 'bg-color-2 text-black'
                      : 'text-gray-700 hover:border-gray-400'
                    : 'opacity-40 cursor-not-allowed text-gray-400'
                }`}
              >
                {duration}
              </Button>
            ))}
          </div>

          <div className='space-y-2'>
            {exercisesWithColors.map((exercise) => {
              const isSelected = selectedExerciseId === exercise.id
              const isEnabled = exercise.id === ENABLED_EXERCISE_ID

              return (
                <div
                  key={exercise.id}
                  className={!isEnabled ? 'opacity-50 pointer-events-none' : ''}
                >
                  <ExerciseCard
                    name={exercise.name}
                    duration={selectedDuration}
                    icon={exercise.icon}
                    isSelected={isSelected}
                    onSelect={() => toggleExercise(exercise)}
                    color={exercise.color}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className='shrink-0 sticky bottom-0'>
        <FixedButton onClick={handleStart} disabled={!selectedExerciseId}>
          start
        </FixedButton>
      </div>
    </div>
  )
}
