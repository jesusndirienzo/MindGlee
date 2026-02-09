'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { BackButton } from '@/components/ui-components/BackButton'
import { FixedButton } from '@/components/ui-components/FixedButton'
import PageLayout from '@/components/page-layout/PageLayout'
import {
  getSituationTopics,
  saveUserSituations,
} from '@/app/actions/onboarding'

interface Topic {
  id: string
  name: string
  title: string
}

export default function SupportPage() {
  const router = useRouter()
  const supabase = createClient()

  const [userId, setUserId] = useState<string | null>(null)
  const [topics, setTopics] = useState<Topic[]>([])
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initPage = async () => {
      // 1. Obtener usuario
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) setUserId(user.id)

      // 2. Obtener topics de la DB (que vienen de Sanity)
      const response = await getSituationTopics()
      if (response.success && response.data) {
        setTopics(response.data as Topic[])
      }
      setIsLoading(false)
    }
    initPage()
  }, [supabase])

  const toggleTopic = (id: string) => {
    setSelectedTopicIds((prev) => {
      if (prev.includes(id)) return prev.filter((t) => t !== id)
      if (prev.length < 3) return [...prev, id]
      return prev
    })
  }

  const handleContinue = async () => {
    if (!userId || selectedTopicIds.length === 0) return

    try {
      await saveUserSituations(userId, selectedTopicIds)
      router.push('/onboarding/anxiety-assessment')
    } catch (error) {
      console.error('Error saving topics:', error)
    }
  }

  if (isLoading)
    return (
      <div className='flex h-screen items-center justify-center font-secondary'>
        loading...
      </div>
    )

  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='flex-shrink-0'>
        <PageLayout
          leftComponent={<BackButton fallbackRoute='/onboarding/about-you' />}
          title={
            <div className='px-4 sm:px-6'>
              <h1 className='title'>what would you like help with?</h1>
              <p className='secondary text-black text-sm sm:text-base'>
                select up to 3 topics that resonate with you
              </p>
            </div>
          }
        />
      </div>

      <div className='flex-1 overflow-y-auto px-4 sm:px-6 pb-40'>
        <div className='w-full max-w-md mx-auto py-4'>
          <div className='flex flex-wrap gap-3 justify-center'>
            {topics.map((topic) => {
              const isSelected = selectedTopicIds.includes(topic.id)
              return (
                <button
                  key={topic.id}
                  onClick={() => toggleTopic(topic.id)}
                  className={`px-6 py-3 rounded-full border text-sm transition-all duration-200 ${
                    isSelected
                      ? 'bg-gray-200 text-gray-900 border-gray-400'
                      : 'bg-transparent text-gray-600 border-gray-300'
                  }`}
                >
                  {topic.title.toLowerCase()}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className='flex-shrink-0 sticky bottom-0'>
        <FixedButton
          onClick={handleContinue}
          disabled={selectedTopicIds.length === 0}
        >
          continue
        </FixedButton>
      </div>
    </div>
  )
}
