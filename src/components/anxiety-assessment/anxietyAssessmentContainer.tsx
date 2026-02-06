'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {Slider} from '@/components/ui/slider'
import { useRouter } from 'next/navigation'
import { createAssessmentLog } from '@/app/actions/anxiety-assessment'
import {AssessmentType} from './types'
import { toast } from "sonner"


export default function AnxietyAssessmentContainer() {
  const [sliderValueAnxiety, setSliderValueAnxiety] = useState<number[]>([2]) //why is this an array of numbers? And why default to two?
  const [sliderValueAvoidance, setSliderValueAvoidance] = useState<number[]>([2])
  const [hasInteractedAnxiety, setHasInteractedAnxiety] = useState(false)
    const [hasInteractedAvoidance, setHasInteractedAvoidance] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()


  const currentLevelAnxiety = AssessmentType[sliderValueAnxiety[0]] //how do this work?
  const currentLevelAvoidance = AssessmentType[sliderValueAvoidance[0]]

  const handleSubmit = async () => {
    setIsLoading(true) //say we're loading an answer
    try {
      const result = await createAssessmentLog( //share the result with the  createAssessmentLog function in actions/anxiety-assessment.ts
        currentLevelAnxiety.value, 
        currentLevelAvoidance.value
      )
      
      if (result.success) { //if this works, move us to the select dimensions page
        router.push('/onboarding/select-dimensions')
      } else {
        toast.error('Failed to save assessment. Please try again') //otherwise, provide a toast please try again message
        console.error('Failed to save assessment:', result.error)
      }
    } catch (error) {
        toast.error('Failed to save assessment. Please try again') //catch any errors and provide a toast please try again message. is both an else and a catch statement necessary?
      console.error('Error saving assessment:', error)
    } finally {
      setIsLoading(false) //set to false once we're done loading, whether it succeeded or failed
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
            step={1} //is this where the 2 comes in? We start in the middle of the slider? is this something added based on radix documentation?
            className='w-full slider-beige' //this is the global css class for the slider
          />
          
          {hasInteractedAnxiety && ( //if the user has interacted with the slider, display the label
            <div className='text-center mt-6'>
              <p className='text-lg'>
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
              <p className='text-lg'>
                {currentLevelAvoidance.label}
              </p>
            </div>
          )}
        </div>
      </div>
      <div className='fixed bottom-12 left-0 right-0 px-4 flex justify-center'>
        <Button 
          onClick={handleSubmit}
          disabled={isLoading || !hasInteractedAnxiety || !hasInteractedAvoidance} //keep button disabled until user has interacted with both sliders and while loading
        >
          {isLoading ? 'Saving...' : 'Continue'}
        </Button>
      </div>
    </div>
  )
}
