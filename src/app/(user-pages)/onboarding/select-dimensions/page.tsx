'use client'

import { useMemo, useState } from 'react'
import { BackButton } from '@/components/ui-components/BackButton'
import { DimensionCard } from '@/components/ui-components/DimensionCard'
import { FixedButton } from '@/components/ui-components/FixedButton'
import PageLayout from '@/components/page-layout/PageLayout'
import { dimensions } from '@/utils/mock-dimensions'

const CARD_COLORS = [
  'bg-violet',
  'bg-indigo',
  'bg-blue',
  'bg-emerald',
  'bg-orange',
  'bg-rose',
]

export default function DimensionSelectPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const dimensionsWithColors = useMemo(() => {
    const shuffledColors = [...CARD_COLORS].sort(() => Math.random() - 0.5)

    return dimensions.map((dim, index) => ({
      id: dim.id,
      name: dim.name,
      description: dim.description,
      icon: dim.icon,
      color: shuffledColors[index % CARD_COLORS.length],
    }))
  }, [])

  const toggleDimension = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    )
  }

  const handleContinue = () => {
    if (selectedIds.length === 0) return
    // Store selected dimensions in localStorage
    localStorage.setItem('selectedDimensions', JSON.stringify(selectedIds))
    console.log('Selected dimensions:', selectedIds)
  }

  return (
    <div className='relative flex flex-col h-screen'>
      <PageLayout
        leftComponent={<BackButton fallbackRoute='/onboarding/about-you' />}
        title={
          <div>
            <h1 className='title'>personalize your journey</h1>
            <p className='secondary text-gray-500'>
              choose what feels most helpful for you
              <br />
              you can always change them later
            </p>
          </div>
        }
      >
        <div className='w-full space-y-[20px] pb-4'>
          {dimensionsWithColors.map((dim) => (
            <DimensionCard
              key={dim.id}
              name={dim.name}
              description={dim.description}
              icon={dim.icon}
              isSelected={selectedIds.includes(dim.id)}
              onSelect={() => toggleDimension(dim.id)}
              color={dim.color}
            />
          ))}
        </div>
      </PageLayout>

      {/* Footer */}
      <div className='flex-shrink-0'>
        <FixedButton
          onClick={handleContinue}
          disabled={selectedIds.length === 0}
        >
          begin your journey
        </FixedButton>
      </div>
    </div>
  )
}
