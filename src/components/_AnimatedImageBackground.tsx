'use client'

import React from 'react'

interface AnimatedImageBackgroundProps {
  children: React.ReactNode
  className?: string
  imageSrc?: string
}

export default function AnimatedImageBackground({
  children,
  className = '',
  imageSrc = 'pexels-duc-tinh-ngo-2147637857-29697941.jpg',
}: AnimatedImageBackgroundProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <style jsx>{`
        @keyframes subtle-move {
          0% {
            transform: scale(1.05) translate(0, 0);
          }
          33% {
            transform: scale(1.08) translate(-1%, -0.5%);
          }
          66% {
            transform: scale(1.06) translate(0.5%, -1%);
          }
          100% {
            transform: scale(1.05) translate(0, 0);
          }
        }
        .animated-bg {
          animation: subtle-move 25s ease-in-out infinite;
        }
      `}</style>

      <div className='fixed inset-0 -z-10 overflow-hidden'>
        <div
          className='absolute inset-0 animated-bg'
          style={{
            backgroundImage: `url('${imageSrc}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* Gradient overlay for text legibility */}
        <div className='absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/40' />
      </div>

      <div className='relative z-10'>{children}</div>
    </div>
  )
}
