import React from 'react'

export function AppDesignWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div
      className='
     w-full
      box-border
      px-4
      py-4
      lg:px-0
      lg:py-0
      lg:mt-app-top
      lg:mb-app-bottom
      lg:ml-auto
      lg:mr-app-right
      min-h-screen
      transition-all duration-300
    '
    >
      {children}
    </div>
  )
}
