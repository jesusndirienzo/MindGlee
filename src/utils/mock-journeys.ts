import { Journey, Exercise } from '@/lib/journey-colors'

export const journeys: Journey[] = [
  {
    id: '1',
    name: 'journey 1',
    exercisesLeft: 4,
    totalExercises: 4,
    color: 'violet',
  },
  {
    id: '2',
    name: 'journey 2',
    exercisesLeft: 4,
    totalExercises: 4,
    color: 'indigo',
  },
  {
    id: '3',
    name: 'journey 3',
    exercisesLeft: 4,
    totalExercises: 4,
    color: 'blue',
  },
]

export const exercises: Record<string, Exercise[]> = {
  '1': [
    {
      id: '1',
      name: 'current exercise',
      completed: false,
      journeyId: '1',
      dimension: 'art therapy',
    },
    {
      id: '2',
      name: 'next exercise',
      completed: false,
      journeyId: '1',
      dimension: 'psychology',
    },
    {
      id: '3',
      name: 'next exercise',
      completed: false,
      journeyId: '1',
      dimension: 'music therapy',
    },
    {
      id: '4',
      name: 'next exercise',
      completed: false,
      journeyId: '1',
      dimension: 'physical therapy',
    },
  ],
  '2': [
    {
      id: '5',
      name: 'current exercise',
      completed: false,
      journeyId: '2',
      dimension: 'art therapy',
    },
    {
      id: '6',
      name: 'next exercise',
      completed: false,
      journeyId: '2',
      dimension: 'psychology',
    },
    {
      id: '7',
      name: 'next exercise',
      completed: false,
      journeyId: '2',
      dimension: 'music therapy',
    },
    {
      id: '8',
      name: 'next exercise',
      completed: false,
      journeyId: '2',
      dimension: 'physical therapy',
    },
  ],
  '3': [
    {
      id: '9',
      name: 'current exercise',
      completed: false,
      journeyId: '3',
      dimension: 'spirituality',
    },
    {
      id: '10',
      name: 'next exercise',
      completed: false,
      journeyId: '3',
      dimension: 'nutrition',
    },
    {
      id: '11',
      name: 'next exercise',
      completed: false,
      journeyId: '3',
      dimension: 'art therapy',
    },
    {
      id: '12',
      name: 'next exercise',
      completed: false,
      journeyId: '3',
      dimension: 'psychology',
    },
  ],
}

export function getJourneyById(id: string): Journey | undefined {
  return journeys.find((j) => j.id === id)
}

export function getExercisesByJourneyId(journeyId: string): Exercise[] {
  return exercises[journeyId] || []
}
