// CURRENTLY UNDER DEVELOPMENT

import { Check, Circle, LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui-shadcn/card'
import { cn } from '@/lib/utils'

interface JourneyCardProps {
  name: string
  description: string
  icon: LucideIcon
  isSelected: boolean
  onSelect: () => void
  color?: string
}

export function JourneyCard({
  name,
  description,
  icon: Icon,
  onSelect,
}: JourneyCardProps) {
  return (
    <Card
      onClick={onSelect}
      className={cn(
        'flex items-center gap-5 h-21 px-5 bg-inherit',
        'transition-colors duration-300'
      )}
    >
      <Icon strokeWidth={1.5} className='h-6 w-6' />

      <div className='flex flex-col flex-1'>
        <span className='text-lg'>{name}</span>
        <span className='text-sm text-gray-500'>{description}</span>
      </div>
    </Card>
  )
}
