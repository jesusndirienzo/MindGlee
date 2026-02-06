'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {Slider} from '@/components/ui/slider'
import { useRouter } from 'next/navigation'
import { createAssessmentLog } from '@/app/actions/anxiety-assessment'
import {AssessmentType} from './types'
import { toast } from "sonner"


export default function AnxietyAssessmentContainer() {
  const [sliderValueAnxiety, setSliderValueAnxiety] = useState<number[]>([2])
  const [sliderValueAvoidance, setSliderValueAvoidance] = useState<number[]>([2])
  const [hasInteractedAnxiety, setHasInteractedAnxiety] = useState(false)
    const [hasInteractedAvoidance, setHasInteractedAvoidance] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
const [error, setError] = useState<string | null>(null)


  const currentLevelAnxiety = AssessmentType[sliderValueAnxiety[0]]
  const currentLevelAvoidance = AssessmentType[sliderValueAvoidance[0]]

  const handleSubmit = async () => {
    setError(null)
    setIsLoading(true)
    try {
      const result = await createAssessmentLog(
        currentLevelAnxiety.value,
        currentLevelAvoidance.value
      )
      
      if (result.success) {
        toast.success('Assessment saved successfully!')
        router.push('/onboarding/select-dimensions')
      } else {
        toast.error('Failed to save assessment. Please try again')
        console.error('Failed to save assessment:', result.error)
      }
    } catch (error) {
        toast.error('Failed to save assessment. Please try again')
      console.error('Error saving assessment:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex-1 flex flex-col justify-center space-y-8 pb-40 px-4'>
      <h1 className='font-bold text-2xl text-center py-8'>Managing your anxiety</h1>
      
      <div className='space-y-6'>
        <h2 className='font-bold text-lg text-center py-14'>How often have you felt anxious this past month?</h2>
        
        <div className='space-y-4'>
          <Slider 
            value={sliderValueAnxiety}
            onValueChange={(value) => {
              setSliderValueAnxiety(value)
              setHasInteractedAnxiety(true)
            }}
            min={0}
            max={4}
            step={1}
            className='w-full slider-beige'
          />
          
          {hasInteractedAnxiety && (
            <div className='text-center mt-6'>
              <p className='text-lg font-semibold'>
                {currentLevelAnxiety.label}
              </p>
            </div>
          )}
        </div>
        <h2 className='font-bold text-lg text-center py-10'>How often have you avoided situations that trigger anxious thoughts or feelings this past month?</h2>
              <div className='space-y-4'>
          <Slider 
            value={sliderValueAvoidance}
            onValueChange={(value) => {
              setSliderValueAvoidance(value)
              setHasInteractedAvoidance(true)
            }}
            min={0}
            max={4}
            step={1}
            className='w-full slider-beige'
          />
          
          {hasInteractedAvoidance && (
            <div className='text-center mt-6'>
              <p className='text-lg font-semibold'>
                {currentLevelAvoidance.label}
              </p>
            </div>
          )}
        </div>
      </div>
      {error && <p>{error}</p>}
      <div className='fixed bottom-12 left-0 right-0 px-4 flex justify-center'>
        <Button 
          onClick={handleSubmit}
          disabled={isLoading || !hasInteractedAnxiety || !hasInteractedAvoidance}
        >
          {isLoading ? 'Saving...' : 'Continue'}
        </Button>
      </div>
    </div>
  )
}
