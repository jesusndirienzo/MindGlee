'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

export interface AnxietyLevel {
  id: string
  level: number
  label: string
  description: string
  svgPath: string
  color: string
  bgColor: string
}

interface AnxietyCardProps {
  level: AnxietyLevel
  isSelected: boolean
  shouldBlur: boolean
  onClick: () => void
  index?: number
}

export default function AnxietyCard({
  level,
  isSelected,
  shouldBlur,
  onClick,
}: AnxietyCardProps) {
  // const [open, setOpen] = useState(false)
  const [showPopover, setShowPopover] = useState(false)

  useEffect(() => {
    if (isSelected) {
      const frame = requestAnimationFrame(() => {
        setShowPopover(true)
      })
      const timer = setTimeout(() => setShowPopover(false), 4000)
      return () => {
        cancelAnimationFrame(frame)
        clearTimeout(timer)
      }
    }
  }, [isSelected])

  const open = isSelected && showPopover

  // useEffect(() => {
  //   if (isSelected) {
  //     setOpen(true)
  //     const timer = setTimeout(() => setOpen(false), 4000)
  //     return () => clearTimeout(timer)
  //   } else {
  //     setOpen(false)
  //   }
  // }, [isSelected])

  return (
    <Popover
      open={open}
      onOpenChange={(value) => {
        setShowPopover(value)
      }}
    >
      <PopoverTrigger asChild>
        <div
          className={`
            w-full px-6 py-5 rounded-2xl shadow-md h-[80px]
            flex items-center gap-4 cursor-pointer
            transition-all duration-300 ease-in-out
            ${isSelected && 'ring-1 shadow-lg scale-105 z-10'}
            ${shouldBlur && 'opacity-50 scale-100'}
          `}
          style={{
            backgroundColor: level.bgColor,
          }}
          onClick={onClick}
        >
          <div>
            <Image
              src={level.svgPath}
              alt={level.label}
              width={50}
              height={50}
            />
          </div>

          <span className='secondary flex-1 text-center'>{level.label}</span>
        </div>
      </PopoverTrigger>
      <PopoverContent
        className='w-95 z-50'
        side='bottom'
        align='center'
        sideOffset={5}
      >
        <div className='space-y-2'>
          <p className='secondary text-center'>{level.description}</p>
        </div>
      </PopoverContent>
    </Popover>
  )
}
