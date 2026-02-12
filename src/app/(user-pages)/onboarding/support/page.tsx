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
  sanityId: string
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
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) setUserId(user.id)

      const response = await getSituationTopics()
      if (response.success && response.data) {
        // Sanity IDs
        const orderedSanityIds = [
          'd57b9ab9-c793-43d1-aaf4-75c8545caf7c', // Social Situations with a person or a group
          '6c730125-da76-4448-a6da-f2acfdb2fb9f', // Speak or Being Center of Attention
          '6f3caa73-f99b-44ec-a881-0b50d0f5a9eb', // Business situation / job interview / exam
          '18cef551-3af0-49a8-83da-a9b65e11c94e', // Avoidance of social situations
          '8f7fcf00-1deb-42cc-86a3-58e682369bce', // Interaction / expressing oneself
        ]

        // Mapping the topics by Sanity ID
        const filteredAndOrdered = orderedSanityIds
          .map((sId) => response.data.find((t: Topic) => t.sanityId === sId))
          .filter(Boolean) as Topic[]

        setTopics(filteredAndOrdered)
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
      router.push('/onboarding/situations-anxiety')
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
      <div className='shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={
            <div className='px-4 sm:px-6'>
              <h1 className='title mb-2'>what would you like help with?</h1>
              <p className='secondary text-gray-500 text-sm sm:text-base'>
                choose the three things that worry you most
              </p>
            </div>
          }
        />
      </div>

      <div className='flex-1 overflow-y-auto px-4 sm:px-6 pb-40'>
        <div className='w-full max-w-md mx-auto py-4'>
          <div className='flex flex-col gap-3 justify-center'>
            {topics.map((topic) => {
              const priorityIndex = selectedTopicIds.indexOf(topic.id)
              const isSelected = priorityIndex !== -1
              return (
                <button
                  key={topic.id}
                  onClick={() => toggleTopic(topic.id)}
                  className={`relative flex items-center justify-center px-6 py-4 rounded-2xl border text-sm transition-all duration-200 ${
                    isSelected
                      ? 'bg-transparent text-gray-600 border-gray-200 shadow-xs'
                      : 'bg-transparent text-gray-600 border-gray-200 shadow-xs'
                  }`}
                >
                  {isSelected && (
                    <span className='absolute left-4 flex h-5 w-5 items-center justify-center rounded-full bg-gray-400 text-[10px] text-white'>
                      {priorityIndex + 1}
                    </span>
                  )}
                  <span className={isSelected ? 'ml-4' : ''}>
                    {topic.title.toLowerCase()}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className='shrink-0 sticky bottom-0'>
        <FixedButton
          onClick={handleContinue}
          disabled={selectedTopicIds.length !== 3}
        >
          continue
        </FixedButton>
      </div>
    </div>
  )
}
