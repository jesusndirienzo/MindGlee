// src/components/ui-components/JourneyCard.tsx
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { JourneyColor, getJourneyColors } from '@/lib/journey-colors'

interface JourneyCardProps {
  href: string
  name: string
  exercisesLeft: number
  color: JourneyColor
}

export function JourneyCard({
  href,
  name,
  exercisesLeft,
  color,
}: JourneyCardProps) {
  const colors = getJourneyColors(color)

  return (
    <Link href={href}>
      <Card
        className={cn(
          'flex items-center justify-between p-5 cursor-pointer',
          'transition-all duration-300 border-0 rounded-2xl',
          colors.bg,
          colors.bgHover,
          colors.text
        )}
      >
        <div className='flex flex-col justify-between gap-1 h-[100px]'>
          <span className='subtitle'>{name}</span>
          <div className='flex flex-col'>
            <span className='secondary opacity-90'>
              {exercisesLeft} exercise{exercisesLeft !== 1 ? 's' : ''} left
            </span>
            <Progress />
          </div>
        </div>

        <div className='bg-white rounded-full p-2 flex items-center justify-center'>
          <ChevronRight className='h-4 w-4' style={{ color: colors.icon }} />
        </div>
      </Card>
    </Link>
  )
}
