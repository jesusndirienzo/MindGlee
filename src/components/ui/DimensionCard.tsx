'use client'

import { Card } from '@/components/ui-shadcn/card'
import { LucideIcon, Check } from 'lucide-react'
import { Circle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DimensionCardProps {
  name: string
  description: string
  icon: LucideIcon
  isSelected: boolean
  onSelect: () => void
}

export function DimensionCard({
  name,
  description,
  icon: Icon,
  isSelected,
  onSelect,
}: DimensionCardProps) {
  return (
    <Card
      onClick={onSelect}
      className={cn(
        'flex items-center gap-5 h-21 px-5'
        // isSelected ? 'border-black bg-gray-50' : 'border-gray-100 bg-white'
      )}
    >
      <Icon strokeWidth={1.5} className='h-6 w-6' />

      <div className='flex flex-col flex-1'>
        <span className='text-lg'>{name}</span>
        <span className='text-sm'>{description}</span>
      </div>

      {isSelected ? (
        <div className='bg-background rounded-full p-1'>
          <Check className='h-4 w-4' />
        </div>
      ) : (
        <Circle strokeWidth={1} color='#E9E3D7' className='h-4 w-4' />
      )}
    </Card>
  )
}
