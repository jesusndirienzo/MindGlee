'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'
import { FixedButton } from '@/components/ui-components/FixedButton'
import AnxietyCheck from '@/components/anxiety-level/AnxietyCheck'
import { AnxietyLevel } from '@/components/anxiety-level/AnxietyCard'
import {
  getUserSelectedTopics,
  updateSituationAnxiety,
} from '@/app/actions/onboarding'

interface Topic {
  id: string
  title: string
  sanityId: string
  priority: number
}

function SituationsAnxietyContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()

  // Get the current step from URL (1, 2, or 3)
  const step = parseInt(searchParams.get('step') || '1')

  const [userId, setUserId] = useState<string | null>(null)
  const [topics, setTopics] = useState<Topic[]>([])
  const [selectedLevel, setSelectedLevel] = useState<AnxietyLevel | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadUserTopics = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()
        if (!user) return
        setUserId(user.id)

        // Fetch SituationTopics previously selected in SupportPage, ordered by priority
        const response = await getUserSelectedTopics(user.id)
        if (response.success && response.data) {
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

  // Get the specific SituationTopic for the current step
  const currentTopic = topics[step - 1]

  const handleContinue = async () => {
    if (!selectedLevel || !userId || !currentTopic) return

    try {
      // Store the anxiety level (1-5) for the current topic in the DB
      await updateSituationAnxiety(userId, currentTopic.id, selectedLevel.level)

      // Navigate to the next step or the next page in the onboarding flow
      if (step < topics.length) {
        setSelectedLevel(null) // Reset selection for the next topic
        router.push(`/onboarding/situations-anxiety?step=${step + 1}`)
      } else {
        router.push('/onboarding/select-dimensions')
      }
    } catch (error) {
      console.error('Error saving anxiety level:', error)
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
            <div>
              <h1>
                how anxious do you feel in {currentTopic.title.toLowerCase()}?
              </h1>
            </div>
          }
        />
      </div>

      <div className='flex-1 overflow-y-auto overflow-x-hidden min-h-0'>
        <div className='min-h-full flex items-end pb-3'>
          <div className='w-full max-w-md mx-auto'>
            <AnxietyCheck
              selectedLevel={selectedLevel}
              onSelectLevel={setSelectedLevel}
            />
          </div>
        </div>
      </div>

      <FixedButton onClick={handleContinue} disabled={!selectedLevel}>
        continue
      </FixedButton>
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
