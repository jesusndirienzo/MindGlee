'use client'

import { Slider } from '@/components/ui/slider'
import { AssessmentType } from './types'

interface Props {
  value: number[]
  onChange: (val: number[]) => void
}

export default function AnxietySlider({ value, onChange }: Props) {
  return (
    <div className='w-full'>
<h1 className='text-2xl font-bold mb-4 text-center text-black'>
  how is your anxiety right now?
</h1>
      <div className='relative pt-2 px-2'>
        <div className='flex justify-center mt-4'>
          <span className='text-sm text-slate-400 font-medium pb-5 pt-6' style={{ color: AssessmentType[value[0] - 1].color }}>
            {AssessmentType[value[0] - 1].label} 
          </span>
        </div>
        {AssessmentType[value[0] - 1].description && (
          <div className='flex justify-center mt-4 pt-6'>
            <span className='text-sm text-slate-400 font-medium'>
              {AssessmentType[value[0] - 1].description}
            </span>
          </div>
        )}
        <Slider
          value={value}
          min={1}
          max={10}
          step={1}
          onValueChange={onChange}
          //Not working currently. Need to figure out how to change the color of the track and thumb based on the value.
          className=' w-full max-w-4xl cursor-pointer pt-10 pb-5' style={{ color: AssessmentType[value[0] - 1].color }} 
        />
      </div>
    </div>
  )
}
