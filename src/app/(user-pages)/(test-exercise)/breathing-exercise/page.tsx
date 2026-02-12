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
  //   const [timeRemaining, setTimeRemaining] = useState(TOTAL_TIME)
  //   const [phase, setPhase] = useState<BreathPhase>('inhale')
  //   const [isRunning, setIsRunning] = useState(true)
  //   const [isCompleted, setIsCompleted] = useState(false)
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

  //   useEffect(() => {
  //     if (!isRunning || timeRemaining <= 0) return

  //     const interval = setInterval(() => {
  //       setTimeRemaining((prev) => {
  //         if (prev <= 1) {
  //           setIsRunning(false)
  //           setIsCompleted(true)
  //           router.push('/quick-relief?complete=true')
  //           return 0
  //         }
  //         return prev - 1
  //       })
  //     }, 1000)

  //     return () => clearInterval(interval)
  //   }, [isRunning, timeRemaining, router])

  // // Countdown timer
  // useEffect(() => {
  //   if (!isRunning || timeRemaining <= 0) return

  //   const interval = setInterval(() => {
  //     setTimeRemaining((prev) => prev - 1)
  //   }, 1000)

  //   return () => clearInterval(interval)
  // }, [isRunning, timeRemaining])

  // // Handle completion
  // useEffect(() => {
  //   if (timeRemaining <= 0 && isRunning) {
  //     setIsRunning(false)
  //     setIsCompleted(true)
  //   }
  // }, [timeRemaining, isRunning])

  // // Navigate after completion
  // useEffect(() => {
  //   if (!isCompleted) return

  //   const timeout = setTimeout(() => {
  //     router.replace('/quick-relief?complete=true')
  //   }, 800)

  //   return () => clearTimeout(timeout)
  // }, [isCompleted, router])

  //   useEffect(() => {
  //     if (!isRunning) return

  //     const timeout = setTimeout(() => {
  //       setPhase(getNextPhase(phase))
  //     }, PHASE_DURATIONS[phase])

  //     return () => clearTimeout(timeout)
  //   }, [phase, isRunning, getNextPhase])

  // Prefetch destination
  useEffect(() => {
    router.prefetch('/quick-relief?complete=true')
  }, [router])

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

  // Navigate after completion
  useEffect(() => {
    if (!isCompleted) return

    const timeout = setTimeout(() => {
      router.replace('/anxiety-level?next=/congratulations')
    }, 800)

    return () => clearTimeout(timeout)
  }, [isCompleted, router])

  // Redirect to congratulations when exercise ends
  useEffect(() => {
    if (!isRunning && timeRemaining === 0) {
      router.push('/anxiety-level?next=/congratulations')
    }
  }, [isRunning, timeRemaining, router])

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
    <div>
      <PageLayout
        leftComponent={<BackButton />}
        title={
          <div>
            <h1 className='title pb-4'>breathing exercise</h1>
            <p className='body text-gray-500 sm:text-base'>
              follow the instructions to calm your mind
              <br />
              just let the rhythm guide you
            </p>
          </div>
        }
      ></PageLayout>

      <div className='flex-1 flex flex-col items-center justify-center mt-25'>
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
            className='mt-20 body text-gray-500'
          >
            {PHASE_INSTRUCTIONS[phase]}
          </motion.p>
        </AnimatePresence>
      </div>

      <FixedButton onClick={handleStop}>close</FixedButton>
    </div>
  )
}
