import { Check, Circle, LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface DimensionCardProps {
  name: string
  description: string
  icon: LucideIcon
  isSelected: boolean
  onSelect: () => void
  color?: string
}

export function DimensionCard({
  name,
  description,
  icon: Icon,
  isSelected,
  onSelect,
  color = 'bg-violet',
}: DimensionCardProps) {
  return (
    <Card
      onClick={onSelect}
      className={cn(
        'flex items-center gap-5 h-[70px] px-5',
        'transition-colors duration-300',
        isSelected ? color : 'bg-inherent'
      )}
    >
      <Icon strokeWidth={1.5} color='#474747' className='h-6 w-6' />

      <div className='flex flex-col flex-1'>
        <span className='body'>{name}</span>
        <span className='secondary text-gray-500'>{description}</span>
      </div>

      {isSelected ? (
        <div className='bg-background rounded-full p-1'>
          <Check className='h-3 w-3' />
        </div>
      ) : (
        <div>
          <Circle strokeWidth={1} color='#E9E3D7' className='h-5 w-5' />
        </div>
      )}
    </Card>
  )
}
