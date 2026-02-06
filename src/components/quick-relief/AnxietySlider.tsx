'use client'

import { Slider } from '@/components/ui/slider'
import { AssessmentType } from './types'

interface Props {
  value: number[]
  onChange: (val: number[]) => void
}

export default function AnxietySlider({ value, onChange }: Props) {
  return (
    <div className='w-full space-y-6'>
      <h1 className='text-center font-light'>
        rate your current anxiety level?
      </h1>
      <div className='relative pt-2 px-2'>
        <Slider
          value={value}
          min={1}
          max={10}
          step={1}
          onValueChange={onChange}
          className='w-full max-w-4-xl cursor-pointer'
        />
        <div className='flex justify-center mt-4'>
          <span className='text-sm text-slate-400 font-light'>
            {AssessmentType[value[0] - 1].label} 
          </span>
        </div>
      </div>
    </div>
  )
}
