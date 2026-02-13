'use client'

import AnxietyCard, { AnxietyLevel } from './AnxietyCard'

const LEVELS: AnxietyLevel[] = [
  {
    id: 'everything-ok',
    level: 1,
    label: 'everything is a-ok!',
    description: 'I feel calm and in control',
    svgPath: '/emoji-1.svg',
    color: '#C2E3A8',
    bgColor: '#C2E3A880',
  },
  {
    id: 'mildly-worried',
    level: 2,
    label: "I'm midly worried",
    description: 'I feel slightly anxious',
    svgPath: '/emoji-2.svg',
    color: '#DEE3A8',
    bgColor: '#DEE3A880',
  },
  {
    id: 'moderately-worried',
    level: 3,
    label: "I'm moderately worried",
    description: 'I feel moderately anxious',
    svgPath: '/emoji-3.svg',
    color: '#FED287',
    bgColor: '#FED28780',
  },
  {
    id: 'out-of-control',
    level: 4,
    label: "I'm feeling more out of control",
    description: 'I feel very anxious',
    svgPath: '/emoji-4.svg',
    color: '#FEBB9A',
    bgColor: '#FEBB9A80',
  },
  {
    id: 'not-functioning',
    level: 5,
    label: "I'm not functioning anymore",
    description: 'I feel overwhelmed',
    svgPath: '/emoji-5.svg',
    color: '#F7ADAF',
    bgColor: '#F7ADAF80',
  },
]

interface Props {
  selectedLevel: AnxietyLevel | null
  onSelectLevel: (level: AnxietyLevel | null) => void
}

export default function AnxietyCheck({ selectedLevel, onSelectLevel }: Props) {
  const hasSelection = selectedLevel !== null

  return (
    <div className='w-full max-w-md mx-auto py-4 relative'>
      {hasSelection && (
        <div
          className='fixed inset-0 z-0'
          onClick={() => onSelectLevel(null)}
        />
      )}

      {/* Cards */}
      <div className='space-y-4 relative'>
        {LEVELS.map((level, index) => {
          const isSelected = selectedLevel?.id === level.id
          const shouldBlur = hasSelection && !isSelected

          return (
            <AnxietyCard
              key={level.id}
              level={level}
              isSelected={isSelected}
              shouldBlur={shouldBlur}
              onClick={() => onSelectLevel(level)}
              index={index}
            />
          )
        })}
      </div>
    </div>
  )
}
