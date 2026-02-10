'use client'

import { useState } from 'react'
import { FixedButton } from '../ui-components/FixedButton'
import { useRouter } from 'next/navigation'
import { createAssessmentLog } from '@/app/actions/anxiety-assessment'
import { toast } from 'sonner'
import AssessmentSlider from './assessmentSlider'
import { AssessmentType, AnxietyAssessmentContainerProps } from './types'
import PageLayout from '../page-layout/PageLayout'
import { BackButton } from '../ui-components/BackButton'

export default function AnxietyAssessmentContainer({
  redirectOnSuccessLink,
}: AnxietyAssessmentContainerProps) {
  const [sliderValueAnxiety, setSliderValueAnxiety] = useState<number[]>([2])
  const [sliderValueAvoidance, setSliderValueAvoidance] = useState<number[]>([
    2,
  ])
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
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='flex-shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={
            <div className='px-4 sm:px-6'>
              <h1 className='title'>managing your anxiety</h1>
              <p className='secondary text-gray-500 text-sm sm:text-base pt-2'>
                please answer the questions below to help us understand your
                experience
              </p>
            </div>
          }
        ></PageLayout>
      </div>

      <div className='flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-6 pb-40'>
        <div className='w-full max-w-md mx-auto space-y-2'>
          <AssessmentSlider
            question='How often have you felt anxious this past month?'
            value={sliderValueAnxiety}
            onValueChange={setSliderValueAnxiety}
          />
          <AssessmentSlider
            question='How often have you avoided situations that trigger anxious thoughts or feelings this past month?'
            value={sliderValueAvoidance}
            onValueChange={setSliderValueAvoidance}
          />
        </div>
      </div>

      <div className='flex-shrink-0 sticky bottom-0'>
        <FixedButton onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? 'Saving...' : 'continue'}
        </FixedButton>
      </div>
    </div>
  )
}
