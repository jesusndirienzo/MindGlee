'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { BackButton } from '@/components/back-button/back-button'
import { Button } from '@/components/ui/button'
import { getSituationTopics, saveUserSituations } from '@/app/actions/onboarding'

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
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initPage = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) setUserId(user.id)

      const response = await getSituationTopics()
      if (response.success && response.data) {
        setTopics(response.data as Topic[])
      }
      setIsLoading(false)
    }
    initPage()
  }, [supabase])

  const toggleTopic = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((t) => t !== id)
        : prev.length < 3 ? [...prev, id] : prev
    )
  }

  const handleContinue = async () => {
    if (!userId || selectedIds.length === 0) return
    
    try {
      await saveUserSituations(userId, selectedIds)
      // Navigating to Sarah's page according to Option 1
      router.push('/onboarding/anxiety-assessment')
    } catch (error) {
      console.error(error)
    }
  }

  if (isLoading) return <div>Loading...</div>

  return (
    <div>
      <header>
        <BackButton fallbackRoute='/onboarding/about-you' />
      </header>

      <main>
        <h1>what would you like help with?</h1>
        <p>select up to 3 topics</p>

        <div>
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => toggleTopic(topic.id)}
              style={{
                border: selectedIds.includes(topic.id) ? '2px solid black' : '1px solid gray'
              }}
            >
              {topic.title}
            </button>
          ))}
        </div>
      </main>

      <footer>
        <Button 
          onClick={handleContinue} 
          disabled={selectedIds.length === 0}
        >
          continue
        </Button>
      </footer>
    </div>
  )
}