export type AssessmentLevel = 'NOT_AT_ALL' | 'SLIGHTLY' | 'MODERATELY' | 'VERY' | 'EXTREMELY'

export const AssessmentType: { value: AssessmentLevel; label: string }[] = [
  { value: 'NOT_AT_ALL', label: 'Not at all' },
  { value: 'SLIGHTLY', label: 'Slightly' },
  { value: 'MODERATELY', label: 'Moderately' },
  { value: 'VERY', label: 'Very' },
  { value: 'EXTREMELY', label: 'Extremely' }
]