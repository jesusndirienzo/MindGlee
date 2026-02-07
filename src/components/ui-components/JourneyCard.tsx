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
  totalExercises: number
  color: JourneyColor
}

export function JourneyCard({
  href,
  name,
  exercisesLeft,
  totalExercises,
  color,
}: JourneyCardProps) {
  const colors = getJourneyColors(color)

  const completed = totalExercises - exercisesLeft
  const progressPercentage = (completed / totalExercises) * 100

  return (
    <Link href={href} className='block'>
      <Card
        className={cn(
          'relative p-5 cursor-pointer',
          'transition-all duration-300 border-0 rounded-2xl',
          colors.bg,
          colors.bgHover,
          colors.text
        )}
      >
        {/* CONTEÚDO */}
        <div className='flex flex-col justify-between h-[100px] pr-14'>
          <span className='subtitle'>{name}</span>

          <div className='flex flex-col w-full'>
            <span className='secondary opacity-90'>
              {exercisesLeft} exercise{exercisesLeft !== 1 ? 's' : ''} left
            </span>
            <Progress value={progressPercentage} />
          </div>
        </div>

        <div className='absolute bottom-5 right-5 bg-color-main rounded-full p-2'>
          <ChevronRight className='h-4 w-4' style={{ color: colors.icon }} />
        </div>
      </Card>
    </Link>
  )
}
