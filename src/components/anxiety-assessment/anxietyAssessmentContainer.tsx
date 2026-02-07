'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { createAssessmentLog } from '@/app/actions/anxiety-assessment'
import { toast } from 'sonner'
import AssessmentSlider from './assessmentSlider'
import { AssessmentType, AnxietyAssessmentContainerProps } from './types'

export default function AnxietyAssessmentContainer({
  redirectOnSuccessLink,
}: AnxietyAssessmentContainerProps) {
  const [sliderValueAnxiety, setSliderValueAnxiety] = useState<number[]>([2])
  const [sliderValueAvoidance, setSliderValueAvoidance] = useState<number[]>([
    2,
  ])
  const [hasInteractedAnxiety, setHasInteractedAnxiety] = useState(false)
  const [hasInteractedAvoidance, setHasInteractedAvoidance] = useState(false)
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
        router.push(redirectOnSuccessLink || '/onboarding/select-dimensions')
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
      <h1 className='font-bold text-2xl text-center py-8'>
        Managing your anxiety
      </h1>

      <div className='space-y-8'>
        <AssessmentSlider
          question='How often have you felt anxious this past month?'
          value={sliderValueAnxiety}
          onValueChange={setSliderValueAnxiety}
          onInteract={() => setHasInteractedAnxiety(true)}
          hasInteracted={hasInteractedAnxiety}
        />

        <AssessmentSlider
          question='How often have you avoided situations that trigger anxious thoughts or feelings this past month?'
          value={sliderValueAvoidance}
          onValueChange={setSliderValueAvoidance}
          onInteract={() => setHasInteractedAvoidance(true)}
          hasInteracted={hasInteractedAvoidance}
        />
      </div>
      <div className='fixed bottom-12 left-0 right-0 px-4 flex justify-center'>
        <Button
          onClick={handleSubmit}
          disabled={
            isLoading || !hasInteractedAnxiety || !hasInteractedAvoidance
          }
        >
          {isLoading ? 'Saving...' : 'Continue'}
        </Button>
      </div>
    </div>
  )
}
