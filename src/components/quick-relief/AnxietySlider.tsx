'use client'

import { Slider } from '@/components/ui/slider'

interface Props {
  value: number[]
  onChange: (val: number[]) => void
}

export default function AnxietySlider({ value, onChange }: Props) {
  return (
    <div className='w-full space-y-6'>
      <p className='text-center text-slate-500 text-sm font-light'>
        rate your current anxiety level?
      </p>
      <div className='relative pt-2 px-2'>
        <Slider
          value={value}
          min={1}
          max={10}
          step={1}
          onValueChange={onChange}
          className='w-full cursor-pointer'
        />
        <div className='flex justify-center mt-4'>
          <span className='text-sm text-slate-400 font-light'>
            {value[0]} 
          </span>
        </div>
      </div>
    </div>
  )
}
