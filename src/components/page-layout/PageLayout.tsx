import React, { ReactNode } from 'react'

interface PageLayoutProps {
  leftComponent?: ReactNode
  rightComponent?: ReactNode
  title?: ReactNode
  children?: ReactNode
  contentPadding?: number
  className?: string
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  leftComponent,
  rightComponent,
  title,
  children,
  contentPadding,
  className = '',
}) => {
  const contentStyle = {
    paddingLeft:
      contentPadding !== undefined ? `${contentPadding}px` : undefined,
    paddingRight:
      contentPadding !== undefined ? `${contentPadding}px` : undefined,
  }

  return (
    <div className={`relative ${className}`}>
      <header className='grid grid-cols-3 h-10'>
        {/* Left Component */}
        <div className='justify-self-start'>
          {leftComponent || <div className='w-10 h-10' />}
        </div>

        {/* Center (empty) */}
        <div />

        {/* Right Component */}
        <div className='justify-self-end'>
          {rightComponent || <div className='w-10 h-10' />}
        </div>
      </header>

      {/* Title */}
      {title && (
        <div className='text-center flex flex-col mt-4'>
          <div className='title' data-align='center'>
            {title}
          </div>
        </div>
      )}

      {/* Children */}
      {children && <div style={contentStyle}>{children}</div>}
    </div>
  )
}

export default PageLayout
