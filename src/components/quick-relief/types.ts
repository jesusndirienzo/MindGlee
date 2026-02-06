import { AnxietyLevel } from '@prisma/client'

export const AssessmentType: { value: AnxietyLevel; label: string }[] = [
  { value: 'SCALE_1', label: 'Everything is A-OK' },
  { value: 'SCALE_2', label: 'You are slightly worried or scared' },
  { value: 'SCALE_3', label: 'You are mildly worried' },
  { value: 'SCALE_4', label: 'Today is a bad day. You still have the skills to get through it' },
  { value: 'SCALE_5', label: 'You are moderately worried and starting to feel more physical pain' },
    { value: 'SCALE_6', label: 'Your worry is starting to take over' },
  { value: 'SCALE_7', label: 'You are feeling more out of control' }, 
  { value: 'SCALE_8', label: 'You are unable to control yourself' },
  { value: 'SCALE_9', label: 'You are not functioning anymore and need urgent help' },
    { value: 'SCALE_10', label: 'The worse panic attack you have ever had. You end up in the ER' },

]