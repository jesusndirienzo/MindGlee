import { AssessmentLevel } from '@prisma/client'

export const AssessmentType: { value: AssessmentLevel; label: string }[] = [
  { value: 'NOT_AT_ALL', label: 'Not at all' },
  { value: 'SLIGHTLY', label: 'Slightly' },
  { value: 'MODERATELY', label: 'Moderately' },
  { value: 'VERY', label: 'Very' },
  { value: 'EXTREMELY', label: 'Extremely' },
]

export interface AssessmentSliderProps {
  question: string
  value: number[]
  onValueChange: (value: number[]) => void
  onInteract: () => void
  hasInteracted: boolean
}

export interface AnxietyAssessmentContainerProps {
  redirectOnSuccessLink?: string
}
