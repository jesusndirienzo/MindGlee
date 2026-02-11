import { Check, Circle, LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

// interface DimensionCardProps {
//   emoji: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10'
//   description: string
//   isSelected: boolean
//   onSelect: () => void
// }

interface DimensionCardProps {
  emoji: '1'
  description: string
}

const variants = {
  1: 'bg-[C2E3A8] opacity-50',
}

export function AnxietyLevelCard({ emoji, description }: DimensionCardProps) {
  return (
    <Card
      //   onClick={onSelect}
      className={cn(
        'flex items-center gap-5 h-[80px] px-5',
        'transition-colors duration-300'
      )}
      //   className={cn(
      //     'flex items-center gap-5 h-[80px] px-5',
      //     'transition-colors duration-300',
      //     isSelected ? color : 'bg-inherent'
      //   )}
    >
      <div className='flex flex-col flex-1'>
        <span className='secondary'>{description}</span>
      </div>

      {/* {isSelected ? (
        <div className='bg-background rounded-full p-1'>
          <Check className='h-3 w-3' />
        </div>
      ) : (
        <div>
          <Circle strokeWidth={1} color='#E9E3D7' className='h-5 w-5' />
        </div>
      )} */}
    </Card>
  )
}
