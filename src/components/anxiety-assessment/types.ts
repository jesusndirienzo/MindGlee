import { AssessmentLevel } from '@prisma/client'

export const AssessmentType: { value: AssessmentLevel; label: string }[] = [
  { value: 'NEVER', label: 'Never' },
  { value: 'OCCASIONALLY', label: 'Occasionally' },
  { value: 'OFTEN', label: 'Often' },
  { value: 'USUALLY', label: 'Usually' },
]

export interface AssessmentSliderProps {
  question: string
  value: number[]
  onValueChange: (value: number[]) => void
}

export interface AnxietyAssessmentContainerProps {
  redirectOnSuccessLink?: string
}
