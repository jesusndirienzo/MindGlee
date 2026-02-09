export type JourneyColor =
  | 'violet'
  | 'indigo'
  | 'blue'
  | 'emerald'
  | 'lime'
  | 'amber'
  | 'orange'
  | 'rose'

export interface Journey {
  id: string
  name: string
  exercisesLeft: number
  totalExercises: number
  color: JourneyColor
}

export interface Exercise {
  id: string
  name: string
  completed: boolean
  journeyId: string
  dimension: string
}

export const journeyColorMap: Record<
  JourneyColor,
  {
    bg: string
    bgHover: string
    text: string
    icon: string
    progress: string
  }
> = {
  violet: {
    bg: 'bg-violet',
    bgHover: 'hover:opacity-90',
    text: 'text-white',
    icon: '#cbb6e6',
    progress: '#cbb6e6',
  },
  indigo: {
    bg: 'bg-indigo',
    bgHover: 'hover:opacity-90',
    text: 'text-white',
    icon: '#a6b1eb',
    progress: '#a6b1eb',
  },
  blue: {
    bg: 'bg-blue',
    bgHover: 'hover:opacity-90',
    text: 'text-white',
    icon: '#98c8da',
    progress: '#98c8da',
  },
  emerald: {
    bg: 'bg-emerald',
    bgHover: 'hover:opacity-90',
    text: 'text-white',
    icon: '#9dddd1',
    progress: '#9dddd1',
  },
  lime: {
    bg: 'bg-lime',
    bgHover: 'hover:opacity-90',
    text: 'text-gray-800',
    icon: '#c2e3a8',
    progress: '#c2e3a8',
  },
  amber: {
    bg: 'bg-amber',
    bgHover: 'hover:opacity-90',
    text: 'text-gray-800',
    icon: '#fedb87',
    progress: '#fedb87',
  },
  orange: {
    bg: 'bg-orange',
    bgHover: 'hover:opacity-90',
    text: 'text-white',
    icon: '#fec183',
    progress: '#fec183',
  },
  rose: {
    bg: 'bg-rose',
    bgHover: 'hover:opacity-90',
    text: 'text-white',
    icon: '#fec183',
    progress: '#fec183',
  },
}

export function getJourneyColors(color: JourneyColor) {
  return journeyColorMap[color]
}
