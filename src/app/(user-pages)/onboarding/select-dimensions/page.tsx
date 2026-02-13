'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { BackButton } from '@/components/ui-components/BackButton'
import { DimensionCard } from '@/components/ui-components/DimensionCard'
import { FixedButton } from '@/components/ui-components/FixedButton'
import PageLayout from '@/components/page-layout/PageLayout'
import { getDimensions, saveUserDimensions } from '@/app/actions/onboarding'
import {
  Palette,
  Music,
  Sparkles,
  Brain,
  Dumbbell,
  Apple,
  HelpCircle,
  LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  'art therapy': Palette,
  'music therapy': Music,
  spirituality: Sparkles,
  psychology: Brain,
  'physical therapy': Dumbbell,
  nutrition: Apple,
}

const CARD_COLORS = [
  'bg-violet',
  'bg-indigo',
  'bg-blue',
  'bg-emerald',
  'bg-orange',
  'bg-rose',
]

interface Dimension {
  id: string
  name: string
  description: string
  icon?: string
}

export default function DimensionSelectPage() {
  const router = useRouter()
  const supabase = createClient()

  const [userId, setUserId] = useState<string | null>(null)
  const [dbDimensions, setDbDimensions] = useState<Dimension[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initPage = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) setUserId(user.id)

      const response = await getDimensions()
      if (response.success && response.data) {
        setDbDimensions(response.data as Dimension[])
      }
      setIsLoading(false)
    }
    initPage()
  }, [supabase])

  const dimensionsWithUI = useMemo(() => {
    // eslint-disable-next-line react-hooks/purity
    const shuffledColors = [...CARD_COLORS].sort(() => Math.random() - 0.5)

    return dbDimensions.map((dim, index) => ({
      ...dim,
      IconComponent: iconMap[dim.name.toLowerCase()] || HelpCircle,
      color: shuffledColors[index % CARD_COLORS.length],
    }))
  }, [dbDimensions])

  const toggleDimension = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    )
  }

  const handleContinue = async () => {
    if (!userId || selectedIds.length === 0) return

    try {
      await saveUserDimensions(userId, selectedIds)
      router.push('/your-journey')
    } catch (error) {
      console.error(error)
    }
  }

  if (isLoading)
    return (
      <div className='flex h-screen items-center justify-center'>
        Loading...
      </div>
    )

  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='flex-shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={
            <div className='px-4 sm:px-6'>
              <h1 className='title mb-2'>personalize your journey</h1>
              <p className='secondary text-gray-500 text-sm sm:text-base'>
                choose what feels most helpful for you
                <br />
                you can always change them later
              </p>
            </div>
          }
        />
      </div>

      <div className='flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-6 pb-40'>
        <div className='w-full max-w-md mx-auto space-y-2 py-4'>
          {dimensionsWithUI.map((dim) => (
            <DimensionCard
              key={dim.id}
              name={dim.name}
              description={dim.description}
              icon={dim.IconComponent}
              isSelected={selectedIds.includes(dim.id)}
              onSelect={() => toggleDimension(dim.id)}
              color={dim.color}
            />
          ))}
        </div>
      </div>

      <div className='flex-shrink-0 sticky bottom-0'>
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
