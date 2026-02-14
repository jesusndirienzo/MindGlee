'use client'

import React from 'react'
import { MeshGradient } from '@paper-design/shaders-react'

interface AnimatedGradientBackgroundProps {
  children: React.ReactNode
  className?: string
}

export default function AnimatedGradientBackground({
  children,
  className = '',
}: AnimatedGradientBackgroundProps) {
  return (
    <div className={className}>
      <div
        className='fixed inset-0 -z-10'
        style={{ backgroundColor: '#90caee' }}
      >
        {' '}
        <MeshGradient
          speed={0.3}
          distortion={0.5}
          swirl={0.5}
          frame={138935.33600007065}
          colors={['#90caee', '#a0b5f8', '#98C8DA', '#9DDDD1', '#BDDEF2']}
          style={{
            height: '100vh',
            width: '100vw',
          }}
        />
        {/* Dark overlay */}
        <div className='fixed inset-0 bg-gray-700/20' />
      </div>

      {/* Content */}
      <div className='relative z-10'>{children}</div>
    </div>
  )
}
