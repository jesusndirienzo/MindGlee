'use client'

type BreathPhase = 'inhale' | 'hold-in' | 'exhale' | 'hold-out'

interface BreathingBubbleProps {
  phase: BreathPhase
  children?: React.ReactNode
  className?: string
}

export default function BreathingBubble({
  phase,
  children,
  className = '',
}: BreathingBubbleProps) {
  const getBubbleScale = () => {
    switch (phase) {
      case 'inhale':
      case 'hold-in':
        return 'scale-100'
      case 'exhale':
      case 'hold-out':
        return 'scale-75'
    }
  }

  const getTransitionDuration = () => {
    if (phase === 'inhale' || phase === 'exhale') {
      return 'duration-[4000ms]'
    }
    return 'duration-0'
  }

  return (
    <div
      className={`
        w-48 h-48 rounded-full flex items-center justify-center
        transition-transform ease-in-out
        ${getBubbleScale()}
        ${getTransitionDuration()}
        ${className}
      `}
      style={{
        background:
          'linear-gradient(135deg, var(--color-violet), var(--color-indigo), var(--color-blue), var(--color-emerald))',
      }}
    >
      {children}
    </div>
  )
}

export type { BreathPhase }
