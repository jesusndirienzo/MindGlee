'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {Slider} from '@/components/ui/slider'
import Link from 'next/link'

type AnxietyLevel = 'NOT_AT_ALL' | 'SLIGHTLY' | 'MODERATELY' | 'VERY' | 'EXTREMELY'

const anxietyLevels: { value: AnxietyLevel; label: string }[] = [
  { value: 'NOT_AT_ALL', label: 'Not at all' },
  { value: 'SLIGHTLY', label: 'Slightly' },
  { value: 'MODERATELY', label: 'Moderately' },
  { value: 'VERY', label: 'Very' },
  { value: 'EXTREMELY', label: 'Extremely' }
]

export default function AnxietyAssessmentContainer() {
  const [sliderValueAnxiety, setSliderValueAnxiety] = useState<number[]>([2])
  const [sliderValueAvoidance, setSliderValueAvoidance] = useState<number[]>([2]) // Start at middle (Moderately)

  const currentLevelAnxiety = anxietyLevels[sliderValueAnxiety[0]]
  const currentLevelAvoidance = anxietyLevels[sliderValueAvoidance[0]]

  const handleSubmit = async () => {
    // TODO: Call server action to save anxiety assessment
    console.log('Selected level:', currentLevelAnxiety.value)
    console.log('Selected avoidance level:', currentLevelAvoidance.value)
  }

  return (
    <div className='flex-1 flex flex-col justify-center space-y-8 pb-40 px-4'>
      <h1 className='font-bold text-2xl'>Managing your anxiety</h1>
      
      <div className='space-y-6'>
        <h2 className='font-bold text-lg'>How anxious are you feeling right now?</h2>
        
        <div className='space-y-4'>
          <Slider 
            value={sliderValueAnxiety}
            onValueChange={setSliderValueAnxiety}
            min={0}
            max={4}
            step={1}
            className='w-full'
          />
          
          <div className='text-center mt-6'>
            <p className='text-lg font-semibold'>
              {currentLevelAnxiety.label}
            </p>
          </div>
        </div>
              <div className='space-y-4'>
          <Slider 
            value={sliderValueAvoidance}
            onValueChange={setSliderValueAvoidance}
            min={0}
            max={4}
            step={1}
            className='w-full'
          />
          
          <div className='text-center mt-6'>
            <p className='text-lg font-semibold'>
              {currentLevelAvoidance.label}
            </p>
          </div>
        </div>
      </div>
      <Link href="/onboarding/select-dimensions">
       <Button 
        onClick={handleSubmit}
        className='mt-8'
      >
        Continue
      </Button>
     </Link>
    </div>
  )
}
