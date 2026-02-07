// src/data/journeys.ts
import { Journey, Exercise } from '@/lib/journey-colors'

export const journeys: Journey[] = [
  {
    id: '1',
    name: 'building confidence in group settings',
    exercisesLeft: 5,
    totalExercises: 10,
    color: 'violet',
  },
  {
    id: '2',
    name: 'journey 2',
    exercisesLeft: 15,
    totalExercises: 15,
    color: 'indigo',
  },
  {
    id: '3',
    name: 'journey 3',
    exercisesLeft: 12,
    totalExercises: 12,
    color: 'blue',
  },
]

export const exercises: Record<string, Exercise[]> = {
  '1': [
    { id: '1', name: 'previous exercise', completed: true, journeyId: '1' },
    { id: '2', name: 'current exercise', completed: false, journeyId: '1' },
    { id: '3', name: 'next exercise', completed: false, journeyId: '1' },
  ],
}
