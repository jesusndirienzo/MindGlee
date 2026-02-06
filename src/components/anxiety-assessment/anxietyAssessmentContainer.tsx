'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {Slider} from '@/components/ui/slider'
import { useRouter } from 'next/navigation'
import { createAssessmentLog } from '@/app/actions/anxiety-assessment'
import {AssessmentType} from './types'

export default function AnxietyAssessmentContainer() {
  const [sliderValueAnxiety, setSliderValueAnxiety] = useState<number[]>([2])
  const [sliderValueAvoidance, setSliderValueAvoidance] = useState<number[]>([2])
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const currentLevelAnxiety = AssessmentType[sliderValueAnxiety[0]]
  const currentLevelAvoidance = AssessmentType[sliderValueAvoidance[0]]

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      const result = await createAssessmentLog(
        currentLevelAnxiety.value,
        currentLevelAvoidance.value
      )
      
      if (result.success) {
        console.log('Selected dimensions are:' + sliderValueAnxiety + currentLevelAnxiety.value + ' and ' + sliderValueAvoidance + currentLevelAvoidance.value          )
        router.push('/onboarding/select-dimensions')
      } else {
        console.error('Failed to save assessment:', result.error)
      }
    } catch (error) {
      console.error('Error saving assessment:', error)
    } finally {
      setIsLoading(false)
    }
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
      <Button 
        onClick={handleSubmit}
        disabled={isLoading}
        className='mt-8'
      >
        {isLoading ? 'Saving...' : 'Continue'}
      </Button>
    </div>
  )
}
