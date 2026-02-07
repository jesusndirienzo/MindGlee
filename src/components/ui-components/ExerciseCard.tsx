import { Check, ChevronRight, Lock } from 'lucide-react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { JourneyColor, getJourneyColors } from '@/lib/journey-colors'

interface ExerciseCardProps {
  href?: string
  name: string
  completed: boolean
  status: 'previous' | 'current' | 'next'
  color: JourneyColor
  dimension: string
}

export function ExerciseCard({
  href,
  name,
  completed,
  status,
  color,
  dimension,
}: ExerciseCardProps) {
  const colors = getJourneyColors(color)

  const opacity = status === 'current' ? 'opacity-100' : 'opacity-70'

  const Icon = completed ? Check : status === 'current' ? ChevronRight : Lock

  const cardContent = (
    <Card
      className={cn(
        'flex items-center justify-between p-5 h-[100px]',
        'transition-all duration-300 border-0 rounded-2xl',
        colors.bg,
        opacity,
        colors.text,
        href && 'cursor-pointer',
        href && colors.bgHover
      )}
    >
      <div className='flex flex-col gap-5'>
        <span className='subtitle opacity-80 capitalize'>
          {status} exercise
        </span>
        <span className='secondary'>{dimension}</span>
      </div>

      <div className='bg-white rounded-full p-2 flex items-center justify-center'>
        <Icon className='h-4 w-4' style={{ color: colors.icon }} />
      </div>
    </Card>
  )

  if (href) {
    return <Link href={href}>{cardContent}</Link>
  }

  return cardContent
}
