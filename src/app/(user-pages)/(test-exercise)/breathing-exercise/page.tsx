'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import BreathingBubble, { type BreathPhase } from '@/components/BreathingBubble'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'
import { FixedButton } from '@/components/ui-components/FixedButton'
import { motion, AnimatePresence } from 'framer-motion'

const PHASE_DURATIONS: Record<BreathPhase, number> = {
  inhale: 4000,
  'hold-in': 4000,
  exhale: 4000,
  'hold-out': 4000,
}

const PHASE_INSTRUCTIONS: Record<BreathPhase, string> = {
  inhale: 'inhale through your nose',
  'hold-in': 'hold your breath',
  exhale: 'exhale through your mouth',
  'hold-out': 'hold empty',
}

const TOTAL_TIME = 1 * 60

export default function BreathingExercisePage() {
  const router = useRouter()
  const [timeRemaining, setTimeRemaining] = useState(TOTAL_TIME)
  const [phase, setPhase] = useState<BreathPhase>('inhale')
  const [isRunning, setIsRunning] = useState(true)

  const isCompleted = timeRemaining <= 0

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
    if (!isRunning || isCompleted) return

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
  }, [isRunning, isCompleted])

  useEffect(() => {
    if (!isCompleted) return

    const timeout = setTimeout(() => {
      router.replace(
        '/anxiety-level?type=after&exerciseId=deep breathing&exerciseName=deep breathing&next=/congratulations'
      )
    }, 800)

    return () => clearTimeout(timeout)
  }, [isCompleted, router])

  // Breathing phase cycle
  useEffect(() => {
    if (!isRunning || isCompleted) return

    const timeout = setTimeout(() => {
      setPhase(getNextPhase(phase))
    }, PHASE_DURATIONS[phase])

    return () => clearTimeout(timeout)
  }, [phase, isRunning, isCompleted, getNextPhase])

  const handleStop = () => {
    setIsRunning(false)
    router.push('/')
  }

  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={
            <div>
              <h1>deep breathing</h1>
              <p className='secondary text-gray-500 mt-1'>
                follow the instructions to calm your mind
                <br />
                just let the rhythm guide you
              </p>
            </div>
          }
        />
      </div>

      <div className='flex-1 overflow-y-auto overflow-x-hidden min-h-0'>
        <div className='w-full min-h-full max-w-md mx-auto flex flex-col gap-12 items-center justify-center'>
          <BreathingBubble phase={phase}>
            <span className='title text-white drop-shadow-md'>
              {formatTime(timeRemaining)}
            </span>
          </BreathingBubble>

          {/* Instructions */}
          <AnimatePresence mode='wait'>
            <motion.p
              key={phase}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              className='body text-gray-500'
            >
              {PHASE_INSTRUCTIONS[phase]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <FixedButton onClick={handleStop}>close</FixedButton>
    </div>
  )
}
