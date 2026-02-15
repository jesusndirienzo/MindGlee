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
    <div className='relative'>
      {/* Header with floating components */}
      {(leftComponent || rightComponent) && (
        <header>
          {leftComponent && <div>{leftComponent}</div>}
          {rightComponent && <div>{rightComponent}</div>}
        </header>
      )}

      {rightComponent && (
        <div className='hidden lg:block absolute top-4 left-4 z-10'>
          {rightComponent}
        </div>
      )}

      {title && (
        <div className={`text-center mt-10`}>
          <div className='title' data-align='center'>
            {title}
          </div>
        </div>
      )}

      {children && <div>{children}</div>}
    </div>
  )
}

export default PageLayout
