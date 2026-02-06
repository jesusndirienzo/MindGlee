import { AnxietyLevel } from '@prisma/client'

export const AssessmentType: { value: AnxietyLevel; label: string; color: string; description: string }[] = [
  { value: 'SCALE_1', label: 'Everything is A-OK', color: 'green', description: 'You are feeling really calm at the moment' },
  { value: 'SCALE_2', label: 'You are slightly worried or scared', color: 'lime', description: 'You are easily distracted and cheered up with little effort' },
  { value: 'SCALE_3', label: 'You are mildly worried', color: 'yellow' , description: 'Things are bothering you, but you are coping'},
  { value: 'SCALE_4', label: 'Today is a bad day. You still have the skills to get through it', color: 'amber', description: 'You may need some extra self-care strategies today' },
  { value: 'SCALE_5', label: 'You are moderately worried and starting to feel more physical pain', color: 'orange', description: 'Tasks you usually find easy are feeling trickier today' },
    { value: 'SCALE_6', label: 'Your worry is starting to take over', color: 'red', description: 'Physical symptoms are present. You may want to reach out for more support today' },
  { value: 'SCALE_7', label: 'You are feeling more out of control', color: 'darkred', description: 'You may experience more intense physical symptoms like a racing heart' }, 
  { value: 'SCALE_8', label: 'You are unable to control yourself', color: 'maroon', description: 'You begin to believe that you will not survive' },
  { value: 'SCALE_9', label: 'You are not functioning anymore and need urgent help', color: 'purple', description: 'You need your support symptom. You may be feeling disconnected from reality' },
    { value: 'SCALE_10', label: 'The worse panic attack you have ever had. You end up in the ER', color: 'black', description: 'you cannot take care of yourself, and can only imagine things getting worse' },
]