'use client'

import { Input } from '../ui-shadcn/input'

interface Props {
  value: string
  onChange: (val: string) => void
}

export default function AnxietyInput({ value, onChange }: Props) {
  return (
    <div className='w-full space-y-10'>
      <h2 className='text-[28px] leading-tight font-normal text-center text-slate-800'>
        what is making you feel anxious?
      </h2>
      <div className='px-2'>
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder='e.g. feeling anxious about work'
          className='h-14 rounded-3xl border-slate-200 bg-white px-6 text-slate-600 placeholder:text-slate-300 focus-visible:ring-slate-200'
        />
      </div>
    </div>
  )
}
