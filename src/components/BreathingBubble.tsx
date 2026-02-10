'use client'
import { MeshGradient } from '@paper-design/shaders-react'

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
        return 'scale-120'
      case 'hold-in':
        return 'scale-120'
      case 'exhale':
        return 'scale-90'
      case 'hold-out':
        return 'scale-90'
    }
  }

  const getTransitionDuration = () => {
    switch (phase) {
      case 'inhale':
        return 'duration-[4000ms]'
      case 'hold-in':
        return 'duration-[500ms]'
      case 'exhale':
        return 'duration-[4000ms]'
      case 'hold-out':
        return 'duration-[500ms]'
    }
  }

  return (
    <div className='relative'>
      {/* MeshGradient bubble */}
      <MeshGradient
        className={`
          border border-color-main
          transition-transform ease-in-out
          ${getBubbleScale()}
          ${getTransitionDuration()}
          ${className}
        `}
        speed={0.6}
        distortion={1}
        swirl={0.2}
        frame={421944.3460003617}
        scale={0.8}
        colors={['#CCB6E6', '#A6B1EC', '#98C8DA']}
        style={{
          borderRadius: 'calc(infinity * 1px)',
          boxShadow: '#00000033 0px 0px 4px 1px',
          height: '192px',
          opacity: '100%',
          rotate: '0deg',
          width: '192px',
        }}
      />

      {/* Timer sobreposto */}
      <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
        {children}
      </div>
    </div>
  )
}

export type { BreathPhase }
