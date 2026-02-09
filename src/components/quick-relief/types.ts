import { AnxietyLevel } from '@prisma/client'

export const AssessmentType: { value: AnxietyLevel; label: string; color: string; description: string }[] = [
  { value: 'SCALE_1', label: 'Everything is A-OK', color: '#22c55e', description: 'You are feeling really calm at the moment' }, // green-500
  { value: 'SCALE_2', label: 'You are slightly worried or scared', color: '#a3e635', description: 'You are easily distracted and cheered up with little effort' }, // lime-400
  { value: 'SCALE_3', label: 'You are mildly worried', color: '#fde047', description: 'Things are bothering you, but you are coping' }, // yellow-300
  { value: 'SCALE_4', label: 'Today is a bad day. You still have the skills to get through it', color: '#fbbf24', description: 'You may need some extra self-care strategies today' }, // amber-400
  { value: 'SCALE_5', label: 'You are moderately worried and starting to feel more physical pain', color: '#fb923c', description: 'Tasks you usually find easy are feeling trickier today' }, // orange-400
  { value: 'SCALE_6', label: 'Your worry is starting to take over', color: '#ef4444', description: 'Physical symptoms are present. You may want to reach out for more support today' }, // red-500
  { value: 'SCALE_7', label: 'You are feeling more out of control', color: '#991b1b', description: 'You may experience more intense physical symptoms like a racing heart' }, // red-900
  { value: 'SCALE_8', label: 'You are unable to control yourself', color: '#7f1d1d', description: 'You begin to believe that you will not survive' }, // dark red
  { value: 'SCALE_9', label: 'You are not functioning anymore and need urgent help', color: '#a21caf', description: 'You need your support symptom. You may be feeling disconnected from reality' }, // purple-700
  { value: 'SCALE_10', label: 'The worse panic attack you have ever had. You end up in the ER', color: '#000000', description: 'you cannot take care of yourself, and can only imagine things getting worse' }, // black
]