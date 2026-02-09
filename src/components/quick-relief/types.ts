import { AnxietyLevel } from '@prisma/client'
export const AssessmentType: {
  value: AnxietyLevel
  label: string
  color: string
  description: string
}[] = [
  {
    value: 'SCALE_1',
    label: 'Everything is A-OK',
    color: '#9dddd1',
    description: 'You are feeling really calm at the moment',
  }, // emerald
  {
    value: 'SCALE_2',
    label: 'You are slightly worried or scared',
    color: '#c2e3a8',
    description: 'You are easily distracted and cheered up with little effort',
  }, // lime
  {
    value: 'SCALE_3',
    label: 'You are mildly worried',
    color: '#9dddd1',
    description: 'Things are bothering you, but you are coping',
  }, // emerald
  {
    value: 'SCALE_4',
    label:
      'Today is a bad day. You still have the skills to get through it though',
    color: '#cbb6e6',
    description: 'You may need some extra self-care strategies today',
  }, // violet
  {
    value: 'SCALE_5',
    label: 'You are moderately worried and starting to feel more physical pain',
    color: '#a6b1eb',
    description: 'Tasks you usually find easy are feeling trickier today',
  }, // indigo
  {
    value: 'SCALE_6',
    label: 'Your worry is starting to take over',
    color: '#7999c0',
    description:
      'Physical symptoms are present. You may want to reach out for more support today',
  }, // blue
  {
    value: 'SCALE_7',
    label: 'You are feeling more out of control',
    color: '#98c8da',
    description:
      'You may experience more intense physical symptoms like a racing heart',
  }, // blue
  {
    value: 'SCALE_8',
    label: 'You are unable to control yourself',
    color: '#6da8bd',
    description: 'You begin to believe that you will not survive',
  }, // blue
  {
    value: 'SCALE_9',
    label: 'You are not functioning anymore and need urgent help',
    color: '#93c5fd',
    description:
      'You need your support symptom. You may be feeling disconnected from reality',
  }, // softer muted blue
  {
    value: 'SCALE_10',
    label: 'The worse panic attack you have ever had. You end up in the ER',
    color: '#a794df',
    description:
      'you cannot take care of yourself, and can only imagine things getting worse',
  }, // softer muted purple
]
