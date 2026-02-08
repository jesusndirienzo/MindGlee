'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation' // Replaced Link with router for better control
import { createClient } from '@/utils/supabase/client'
import { BackButton } from '@/components/back-button/back-button'
import { DimensionCard } from '@/components/dimension-card/dimension-card'
import { Button } from '@/components/ui/button'
import { 
  Palette, 
  Music, 
  Sparkles, 
  Brain, 
  Dumbbell, 
  Apple, 
  HelpCircle 
} from 'lucide-react'
import { getDimensions, saveUserDimensions } from '@/app/actions/onboarding'

const iconMap: Record<string, any> = {
  'art therapy': Palette,
  'music therapy': Music,
  'spirituality': Sparkles,
  'psychology': Brain,
  'physical therapy': Dumbbell,
  'nutrition': Apple,
}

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
      const { data: { user } } = await supabase.auth.getUser()
      if (user) setUserId(user.id)

      const response = await getDimensions()
      if (response.success && response.data) {
        setDbDimensions(response.data as Dimension[])
      }
      setIsLoading(false)
    }
    initPage()
  }, [supabase])

  const toggleDimension = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    )
  }

  const handleContinue = async () => {
    if (!userId || selectedIds.length === 0) return
    
    try {
      // Persist to DB using Server Action
      await saveUserDimensions(userId, selectedIds)
      
      // Navigate to the next step in the flow
      router.push('/onboarding/anxiety-assessment') 
    } catch (error) {
      console.error(error)
    }
  }

  if (isLoading) return <div>Loading...</div>

  return (
    <div className='min-h-screen p-6 flex flex-col items-center'>
      <header className='w-full max-w-md mb-8 flex justify-start'>
        <BackButton fallbackRoute='/onboarding/support' />
      </header>

      <main className='w-full max-w-md flex-1 flex flex-col'>
        <h1 className='text-2xl font-bold mb-4 text-center text-black'>
          personalize your journey
        </h1>
        <p className='text-gray-500 mb-10 text-center text-sm'>
          choose what feels most helpful for you, you can always change them later
        </p>

        <div className='w-full space-y-4'>
  {dbDimensions.map((dim) => {
    // Buscamos el icono en el mapa, si no existe usamos HelpCircle
    const IconComponent = iconMap[dim.name.toLowerCase()] || HelpCircle

    return (
      <DimensionCard
        key={dim.id}
        name={dim.name}
        description={dim.description}
        icon={IconComponent} // <--- Pasamos el componente dinámico
        isSelected={selectedIds.includes(dim.id)}
        onSelect={() => toggleDimension(dim.id)}
      />
    )
  })}
</div>
      </main>

      <footer className='w-full max-w-md mt-10 pb-10 flex flex-col items-center gap-4'>
        <Button onClick={handleContinue} disabled={selectedIds.length === 0}>
          begin your journey
        </Button>
      </footer>
    </div>
  )
}