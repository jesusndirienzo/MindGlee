'use client'

import AnxietyCard, { AnxietyLevel } from './AnxietyCard'

const LEVELS: AnxietyLevel[] = [
  {
    id: 'everything-ok',
    level: 1,
    label: 'I feel calm and in control',
    description:
      'I’m the calmest I’ve ever been! I’m smiling and feeling happy!',
    svgPath: '/emoji-1.svg',
    color: '#C2E3A8',
    bgColor: '#C2E3A880',
  },
  {
    id: 'mildly-worried',
    level: 2,
    label: 'I feel slightly anxious',
    description: "things are bothering me, but I'm coping",
    svgPath: '/emoji-2.svg',
    color: '#DEE3A8',
    bgColor: '#DEE3A880',
  },
  {
    id: 'moderately-worried',
    level: 3,
    label: 'I feel moderately anxious',
    description:
      'easy things are becoming difficult, I may need some extra self-care strategies',
    svgPath: '/emoji-3.svg',
    color: '#FED287',
    bgColor: '#FED28780',
  },
  {
    id: 'out-of-control',
    level: 4,
    label: 'I feel very anxious',
    description: "I'm unable to do things the way I usually do them",
    svgPath: '/emoji-4.svg',
    color: '#FEBB9A',
    bgColor: '#FEBB9A80',
  },
  {
    id: 'not-functioning',
    level: 5,
    label: 'I feel overwhelmed',
    description: "I'm feeling disconnected from reality",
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
    <div className='w-full max-w-md mx-auto relative'>
      {hasSelection && (
        <div
          className='fixed inset-0 z-0'
          onClick={() => onSelectLevel(null)}
        />
      )}

      {/* Cards */}
      <div className='space-y-3 relative flex flex-col justify-center item-center'>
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
