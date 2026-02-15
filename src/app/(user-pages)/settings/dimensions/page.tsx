'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { BackButton } from '@/components/ui-components/BackButton'
import { DimensionCard } from '@/components/ui-components/DimensionCard'
import { FixedButton } from '@/components/ui-components/FixedButton'
import PageLayout from '@/components/page-layout/PageLayout'
import { getDimensions } from '@/app/actions/onboarding'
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

      // Buscar dimensões já escolhidas pelo usuário
      if (user) {
        const { data: userDimensions } = await supabase
          .from('user_dimensions')
          .select('dimension_id')
          .eq('user_id', user.id)

        if (userDimensions) {
          setSelectedIds(userDimensions.map((ud) => ud.dimension_id))
        }
      }

      setIsLoading(false)
    }
    initPage()
  }, [supabase])

  const dimensionsWithUI = useMemo(() => {
    // eslint-disable-next-line react-hooks/purity
    const shuffledColors = [...CARD_COLORS].sort(() => Math.random() - 0.5)

    return dbDimensions
      .filter((dim) => selectedIds.includes(dim.id)) // Filtrar apenas as selecionadas
      .map((dim, index) => ({
        ...dim,
        IconComponent: iconMap[dim.name.toLowerCase()] || HelpCircle,
        color: shuffledColors[index % CARD_COLORS.length],
      }))
  }, [dbDimensions, selectedIds])

  const handleContinue = () => {
    router.push('/your-journey')
  }

  if (isLoading)
    return (
      <div className='flex h-screen items-center justify-center'>
        loading...
      </div>
    )

  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={<h1>your dimensions</h1>}
        />
      </div>

      <div className='h-full mb-10 flex overflow-y-auto overflow-x-hidden min-h-0'>
        <div className='flex flex-col items-center justify-center gap-6 w-full max-w-md mx-auto'>
          <div className='w-full max-w-md mx-auto pt-3 py-1 space-y-3 relative flex flex-col justify-center item-center'>
            {dimensionsWithUI.length > 0 ? (
              dimensionsWithUI.map((dim) => (
                <DimensionCard
                  key={dim.id}
                  name={dim.name}
                  description={dim.description}
                  icon={dim.IconComponent}
                  isSelected={true}
                  onSelect={() => {}}
                  color={dim.color}
                />
              ))
            ) : (
              <div className='text-center text-gray-500 py-8'>
                <p> no dimensions selected yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
