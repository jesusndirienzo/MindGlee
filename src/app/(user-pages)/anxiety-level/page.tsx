// 'use client'

// import MoodSelector from '@/components/mood-selector/MoodSelector'
// import { useMood } from '@/contexts/MoodContext'
// import { useRouter } from 'next/navigation'

// export default function AnxietyLevelPage() {
//   const { setCurrentMood, addMoodToHistory, currentMood } = useMood()
//   const router = useRouter()

//   const handleNext = () => {
//     if (currentMood) {
//       addMoodToHistory(currentMood)
//     }
//     // router.back();
//     router.push('/your-journey')
//   }

//   return (
//     <MoodSelector
//       initialPosition={
//         currentMood ? { x: currentMood.x, y: currentMood.y } : undefined
//       }
//       onColorChange={setCurrentMood}
//       onNext={handleNext}
//     />
//   )
// }

'use client'

import { useState } from 'react'
import { BackButton } from '@/components/ui/BackButton'
import { FixedButton } from '@/components/ui/FixedButton'
import { DimensionCard } from '@/components/ui/DimensionCard'
import { dimensions } from '@/utils/mock-dimensions'

export default function BasePage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const toggleDimension = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    )
  }

  const handleContinue = () => {
    if (selectedIds.length === 0) return
    localStorage.setItem('selectedDimensions', JSON.stringify(selectedIds))
    console.log('Selected dimensions:', selectedIds)
  }

  return (
    <div className='relative flex flex-col h-[calc(100vh-64px-50px)]'>
      <div className='absolute top-0 left-0 z-20'>
        <BackButton fallbackRoute='/onboarding/about-you' />
      </div>

      {/* FIXED HEADER SPACE */}
      <div className='h-[calc(124px-64px)]' />

      {/* FIXED TITLE */}
      <div className='flex-shrink-0'>
        <div className='h-31 flex flex-col items-center gap-2 text-center'>
          <h1 className='text-xl'>personalize your journey</h1>
          <p className='text-gray-500 text-sm'>
            choose what feels most helpful for you
            <br />
            you can always change them later
          </p>
        </div>
      </div>

      {/* SCROLLABLE CONTENT */}
      <div className='flex-1 overflow-y-auto'>
        <div className='w-full space-y-4 pb-4'>
          {dimensions.map((dim) => (
            <DimensionCard
              key={dim.id}
              name={dim.name}
              description={dim.description}
              icon={dim.icon}
              isSelected={selectedIds.includes(dim.id)}
              onSelect={() => toggleDimension(dim.id)}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className='flex-shrink-0'>
        <FixedButton
          onClick={handleContinue}
          disabled={selectedIds.length === 0}
        >
          begin your journey
        </FixedButton>
      </div>
    </div>
  )
}
