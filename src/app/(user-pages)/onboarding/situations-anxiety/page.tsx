'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'
import { FixedButton } from '@/components/ui-components/FixedButton'
import AnxietyCheck from '@/components/anxiety-level/AnxietyCheck'
import { AnxietyLevel } from '@/components/anxiety-level/AnxietyCard'
import { getSituationTopics } from '@/app/actions/onboarding'

interface Topic {
  id: string
  title: string
  sanityId: string
}

function SituationsAnxietyContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()

  const step = parseInt(searchParams.get('step') || '1')

  // CAMBIO AQUÍ: Datos de prueba iniciales para evitar el loading infinito
  const [topics, setTopics] = useState<Topic[]>([
    {
      id: '1',
      title: 'Social Situations with a person or a group',
      sanityId: 's1',
    },
    { id: '2', title: 'interaction / expressing oneself', sanityId: 's2' },
    { id: '3', title: 'speak or being center of attention', sanityId: 's3' },
  ])
  const [selectedLevel, setSelectedLevel] = useState<AnxietyLevel | null>(null)
  const [isLoading, setIsLoading] = useState(false) // CAMBIO AQUÍ: Empezamos en false

  useEffect(() => {
    const loadUserTopics = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()
        if (!user) return

        const response = await getSituationTopics()
        if (response.success && response.data && response.data.length > 0) {
          setTopics(response.data as Topic[])
        }
      } catch (error) {
        console.error('Error loading topics:', error)
      } finally {
        setIsLoading(false)
      }
    }
    loadUserTopics()
  }, [supabase])

  const currentTopic = topics[step - 1]

  const handleContinue = () => {
    if (!selectedLevel) return

    if (step < 3) {
      setSelectedLevel(null)
      router.push(`/onboarding/situations-anxiety?step=${step + 1}`)
    } else {
      router.push('/onboarding/select-dimensions')
    }
  }

  if (isLoading || !currentTopic) {
    return (
      <div className='flex h-screen items-center justify-center font-secondary'>
        loading...
      </div>
    )
  }

  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={
            <div className='px-4 sm:px-6'>
              <h1 className='title mb-2'>
                how do you feel in {currentTopic.title.toLowerCase()}?
              </h1>
            </div>
          }
        />
      </div>

      <div className='flex-1 overflow-y-auto px-4 sm:px-6 mt-2 pb-40'>
        <AnxietyCheck
          selectedLevel={selectedLevel}
          onSelectLevel={setSelectedLevel}
        />
      </div>

      <div className='shrink-0 sticky bottom-0'>
        <FixedButton onClick={handleContinue} disabled={!selectedLevel}>
          continue
        </FixedButton>
      </div>
    </div>
  )
}

export default function SituationsAnxietyPage() {
  return (
    <Suspense fallback={<div>loading...</div>}>
      <SituationsAnxietyContent />
    </Suspense>
  )
}
