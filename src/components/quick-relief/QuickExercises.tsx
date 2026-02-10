import { ReactNode } from 'react'

interface ExerciseCardProps {
  name: string
  duration: string
  icon: ReactNode
  isSelected: boolean
  onSelect: () => void
  color: string
}

export function ExerciseCard({
  name,
  duration,
  icon,
  isSelected,
  onSelect,
  color,
}: ExerciseCardProps) {
  return (
    <button
      onClick={onSelect}
      className={`w-full p-6 rounded-2xl text-white text-left transition-all duration-300 ${color} ${
        isSelected
          ? 'ring-2 ring-white ring-offset-2'
          : 'opacity-60 hover:opacity-100'
      }`}
    >
      <div className='flex items-center justify-between'>
        <div className='flex flex-col gap-1'>
          <h3 className='subtitle'>{name}</h3>
          <p className='body'>{duration}</p>
        </div>
        <div className='flex-shrink-0 bg-white/30 rounded-full p-3 backdrop-blur-sm'>
          {icon}
        </div>
      </div>
    </button>
  )
}
