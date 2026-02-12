import React, { ReactNode } from 'react'
import styles from './PageLayout.module.css'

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
    <div className={`${styles.container} ${className} relative`}>
      {/* Header with floating components */}
      {(leftComponent || rightComponent) && (
        <header className={styles.header}>
          {leftComponent && (
            <div className={styles.headerLeft}>{leftComponent}</div>
          )}
          {rightComponent && (
            <div className={`${styles.headerRight} lg:hidden`}>
              {rightComponent}
            </div>
          )}
        </header>
      )}

      {rightComponent && (
        <div className='hidden lg:block absolute top-4 left-4 z-10'>
          {rightComponent}
        </div>
      )}

      {(title || children) && (
        <div className={styles.content} style={contentStyle}>
          {title && (
            <div className={styles.titleContainer} data-align='center'>
              {title}
            </div>
          )}

          {children && <div className={styles.contentArea}>{children}</div>}
        </div>
      )}
    </div>
  )
}

export default PageLayout
