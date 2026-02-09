'use client'

import { Slider } from '@/components/ui/slider'
import { AssessmentType } from './types'
import PageLayout from '../page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'

interface Props {
  value: number[]
  onChange: (val: number[]) => void
}

export default function AnxietySlider({ value, onChange }: Props) {
  return (
    <div className='w-full'>
      <PageLayout
        leftComponent={<BackButton fallbackRoute='/onboarding/about-you' />}
        title={
          <div className='px-4 sm:px-6'>
            <h1 className='title'>how are you feeling today?</h1>
          </div>
        }
      >
        <div className='relative pt-2 px-2'>
          <div className='flex justify-center mt-4'>
            <span
              className='text-sm font-medium pb-5 pt-6'
              style={{ color: AssessmentType[value[0] - 1].color }}
            >
              {AssessmentType[value[0] - 1].label}
            </span>
          </div>
          {AssessmentType[value[0] - 1].description && (
            <div className='flex justify-center mt-4 pt-6'>
              <p className='secondary text-gray-500 text-sm sm:text-base'>
                {AssessmentType[value[0] - 1].description}
              </p>
            </div>
            
          )}
          <Slider
            value={value}
            min={1}
            max={10}
            step={1}
            onValueChange={onChange}
            //Not working currently. Need to figure out how to change the color of the track and thumb based on the value.
            className='w-full max-w-4xl cursor-pointer pt-10 pb-5'
            style={{ color: AssessmentType[value[0] - 1].color }}
          />
        </div>
      </PageLayout>
    </div>
  )
}
