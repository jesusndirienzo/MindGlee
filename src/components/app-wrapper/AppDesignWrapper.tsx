import React from 'react'

export function AppDesignWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div
      className='
      mt-4 mx-4 mb-10
      lg:mt-app-top
      lg:mb-app-bottom
      lg:ml-app-left
      lg:mr-app-right
      min-h-screen
      transition-all duration-300
    '
    >
      {children}
    </div>
  )
}
