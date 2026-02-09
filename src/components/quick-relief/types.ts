import { AnxietyLevel } from '@prisma/client'

export const AssessmentType: { value: AnxietyLevel; label: string; color: string; description: string }[] = [
  
    { value: 'SCALE_1', label: 'Everything is A-OK', color: '#bbf7d0', description: 'You are feeling really calm at the moment' }, // green-200
    { value: 'SCALE_2', label: 'You are slightly worried or scared', color: '#4ade80', description: 'You are easily distracted and cheered up with little effort' }, // green-400
    { value: 'SCALE_3', label: 'You are mildly worried', color: '#166534', description: 'Things are bothering you, but you are coping' }, // green-800
    { value: 'SCALE_4', label: 'Today is a bad day. You still have the skills to get through it', color: '#c4b5fd', description: 'You may need some extra self-care strategies today' }, // violet-300
    { value: 'SCALE_5', label: 'You are moderately worried and starting to feel more physical pain', color: '#a78bfa', description: 'Tasks you usually find easy are feeling trickier today' }, // purple-400
    { value: 'SCALE_6', label: 'Your worry is starting to take over', color: '#6d28d9', description: 'Physical symptoms are present. You may want to reach out for more support today' }, // violet-800
    { value: 'SCALE_7', label: 'You are feeling more out of control', color: '#93c5fd', description: 'You may experience more intense physical symptoms like a racing heart' }, // blue-300
    { value: 'SCALE_8', label: 'You are unable to control yourself', color: '#3b82f6', description: 'You begin to believe that you will not survive' }, // blue-500
    { value: 'SCALE_9', label: 'You are not functioning anymore and need urgent help', color: '#1e3a8a', description: 'You need your support symptom. You may be feeling disconnected from reality' }, // blue-900
    { value: 'SCALE_10', label: 'The worse panic attack you have ever had. You end up in the ER', color: '#0c4a6e', description: 'you cannot take care of yourself, and can only imagine things getting worse' }, // blue-950
]