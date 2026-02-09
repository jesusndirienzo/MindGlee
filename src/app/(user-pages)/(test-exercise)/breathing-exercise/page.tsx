'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import BreathingBubble, { type BreathPhase } from '@/components/BreathingBubble'

const PHASE_DURATIONS: Record<BreathPhase, number> = {
  inhale: 4000,
  'hold-in': 4000,
  exhale: 4000,
  'hold-out': 4000,
}

const PHASE_INSTRUCTIONS: Record<BreathPhase, string> = {
  inhale: 'Breathe in...',
  'hold-in': 'Hold...',
  exhale: 'Breathe out...',
  'hold-out': 'Hold...',
}

const TOTAL_TIME = 1 * 60 // 5 minutes in seconds

export default function BreathingExercisePage() {
  const router = useRouter()
  const [timeRemaining, setTimeRemaining] = useState(TOTAL_TIME)
  const [phase, setPhase] = useState<BreathPhase>('inhale')
  const [isRunning, setIsRunning] = useState(true)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getNextPhase = useCallback((currentPhase: BreathPhase): BreathPhase => {
    const phases: BreathPhase[] = ['inhale', 'hold-in', 'exhale', 'hold-out']
    const currentIndex = phases.indexOf(currentPhase)
    return phases[(currentIndex + 1) % phases.length]
  }, [])

  // Countdown timer
  useEffect(() => {
    if (!isRunning || timeRemaining <= 0) return

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, timeRemaining])

  // Redirect to congratulations when exercise ends
  useEffect(() => {
    if (!isRunning && timeRemaining === 0) {
      router.push('/congratulations')
    }
  }, [isRunning, timeRemaining, router])

  // Breathing phase cycle
  useEffect(() => {
    if (!isRunning) return

    const timeout = setTimeout(() => {
      setPhase(getNextPhase(phase))
    }, PHASE_DURATIONS[phase])

    return () => clearTimeout(timeout)
  }, [phase, isRunning, getNextPhase])

  const handleStop = () => {
    setIsRunning(false)
    router.push('/quick-relief')
  }

  return (
    <div className='min-h-[85vh] bg-color-main flex flex-col items-center px-6 py-12'>
      <div className='text-center max-w-md'>
        <h1 className='title mb-4'>Breathing Exercise</h1>
        <p className='secondary'>
          Follow the bubble and instructions to calm your mind. Breathe
          naturally and let the rhythm guide you.
        </p>
      </div>

      <div className='flex-1 flex flex-col items-center justify-center'>
        {/* Breathing bubble */}
        <BreathingBubble phase={phase}>
          <span className='text-4xl font-bold text-white drop-shadow-md'>
            {formatTime(timeRemaining)}
          </span>
        </BreathingBubble>

        {/* Instructions */}
        <p className='mt-8 text-xl font-semibold text-foreground'>
          {PHASE_INSTRUCTIONS[phase]}
        </p>
      </div>

      <Button variant='default' onClick={handleStop}>
        Close Exercise
      </Button>
    </div>
  )
}
