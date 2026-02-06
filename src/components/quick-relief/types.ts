import { AnxietyLevel } from '@prisma/client'

export const AssessmentType: { value: AnxietyLevel; label: string }[] = [
  { value: 'SCALE_1', label: '1' },
  { value: 'SCALE_2', label: '2' },
  { value: 'SCALE_3', label: '3' },
  { value: 'SCALE_4', label: '4' },
  { value: 'SCALE_5', label: '5' },
    { value: 'SCALE_6', label: '6' },
  { value: 'SCALE_7', label: '7' }, 
  { value: 'SCALE_8', label: '8' },
  { value: 'SCALE_9', label: '9' },
    { value: 'SCALE_10', label: '10' },


]