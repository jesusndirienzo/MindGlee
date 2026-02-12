'use client'

import Image from 'next/image'

export interface AnxietyLevel {
  id: string
  level: number
  label: string
  svgPath: string
  color: string
  bgColor: string
}

interface AnxietyCardProps {
  level: AnxietyLevel
  isSelected: boolean
  onClick: () => void
  index?: number
}

export default function AnxietyCard({
  level,
  isSelected,
  onClick,
}: AnxietyCardProps) {
  return (
    <div
      className={`
          w-full px-6 py-5 rounded-2xl shadow-md
          flex items-center gap-4
          ${isSelected && 'ring-4 ring-offset-2 shadow-lg'}
        `}
      style={{
        backgroundColor: level.bgColor,
      }}
    >
      <div>
        <Image src={level.svgPath} alt={level.label} width={50} height={50} />
      </div>

      <span className='secondary flex-1 text-center'>{level.label}</span>
    </div>
  )
}
