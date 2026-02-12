'use client'

import AnxietyCard, { AnxietyLevel } from './AnxietyCard'

const LEVELS: AnxietyLevel[] = [
  {
    id: 'everything-ok',
    level: 1,
    label: 'everything is a-ok!',
    svgPath: '/emoji-1.svg',
    color: '#C2E3A8',
    bgColor: '#C2E3A880',
  },
  {
    id: 'mildly-worried',
    level: 2,
    label: "I'm midly worried",
    svgPath: '/emoji-2.svg',
    color: '#DEE3A8',
    bgColor: '#DEE3A880',
  },
  {
    id: 'moderately-worried',
    level: 3,
    label: "I'm moderately worried",
    svgPath: '/emoji-3.svg',
    color: '#FED287',
    bgColor: '#FED28780',
  },
  {
    id: 'out-of-control',
    level: 4,
    label: "I'm feeling more out of control",
    svgPath: '/emoji-4.svg',
    color: '#FEBB9A',
    bgColor: '#FEBB9A80',
  },
  {
    id: 'not-functioning',
    level: 5,
    label: "I'm not functioning anymore",
    svgPath: '/emoji-5.svg',
    color: '#F7ADAF',
    bgColor: '#F7ADAF80',
  },
]

interface Props {
  selectedLevel: AnxietyLevel | null
  onSelectLevel: (level: AnxietyLevel) => void
}

export default function AnxietyCheck({ selectedLevel, onSelectLevel }: Props) {
  return (
    <div className='w-full max-w-md mx-auto space-y-2 py-4'>
      {LEVELS.map((level, index) => (
        <AnxietyCard
          key={level.id}
          level={level}
          isSelected={selectedLevel?.id === level.id}
          onClick={() => onSelectLevel(level)}
          index={index}
        />
      ))}
    </div>
  )
}
