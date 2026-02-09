'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { BackButton } from '@/components/ui-components/BackButton'
import { Button } from '@/components/ui/button'
import { createClient } from '@/utils/supabase/client'
import { form } from 'sanity/structure'

export default function AboutYouPage() {
  const router = useRouter()
  const supabase = createClient()

  const [userId, setUserId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '' as
      | 'MALE'
      | 'FEMALE'
      | 'NON_BINARY'
      | 'OTHER'
      | 'PREFER_NOT_TO_SAY'
      | '',
  })

  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([])

  const keywords = [
    'Meeting new people',
    'Public speaking',
    'Group conversations',
    'Being judged',
    'Small talk',
    'Phone calls',
    'Eating in public',
    'Performance situations',
    'Authority figures',
    'Crowded spaces',
    'Being center of attention',
    'Work presentations',
    'Dating',
    'Job interview',
    'Asserting myself',
    'Embarrassment fear',
    'Overthinking',
    'Rumination',
    'Avoidance',
    'Perfectionism',
    'Self-criticism',
  ]

  const ageRanges = [
    'Under 18',
    '18-24',
    '25-34',
    '35-44',
    '45-54',
    '55-64',
    '65+',
  ]

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) {
        setUserId(user.id)
      }
    }
    getUser()
  }, [supabase])

  const toggleKeyword = (word: string) => {
    setSelectedKeywords((prev) =>
      prev.includes(word)
        ? prev.filter((w) => w !== word)
        : prev.length < 3
          ? [...prev, word]
          : prev
    )
  }

  const isFormValid =
    formData.name &&
    formData.age &&
    formData.gender &&
    selectedKeywords.length > 0

  const handleContinue = async () => {
    if (!isFormValid) return

    try {
      const response = await fetch('/api/onboarding/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userId,
          name: formData.name,
          ageRange: formData.age,
          gender: formData.gender,
          topics: selectedKeywords,
        }),
      })

      if (response.ok) {
        router.push('/onboarding/anxiety-assessment')
      }
    } catch (error) {
      console.error(error)
    }
  }

  const inputClasses =
    'w-full p-4 rounded-full border border-gray-100 bg-white text-sm outline-none focus:border-black transition-all text-black placeholder:text-gray-400'

  return (
    <div className='min-h-screen   p-6 flex flex-col items-center'>
      <header className='w-full max-w-md mb-8 flex justify-start'>
        <BackButton fallbackRoute='/onboarding' />
      </header>

      <main className='w-full max-w-md flex-1 flex flex-col'>
        <h1 className='text-2xl font-bold mb-4 text-center text-black'>
          about you...
        </h1>
        <p className='text-gray-500 mb-8 text-center text-sm'>
          Help us personalize your experience
          <br />
          and track your progress
        </p>

        <div className='w-full space-y-6'>
          <div className='space-y-2'>
            <label className='text-lg font-bold text-black ml-1'>
              what should we call you?
            </label>
            <input
              type='text'
              placeholder='your name'
              className={inputClasses}
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className='space-y-2'>
            <label className='text-lg font-bold text-black ml-1'>
              how old are you?
            </label>
            <select
              className={`${inputClasses} cursor-pointer ${
                formData.age === '' ? 'text-gray-400' : 'text-black'
              }`}
              value={formData.age}
              onChange={(e) =>
                setFormData({ ...formData, age: e.target.value })
              }
            >
              <option value='' disabled>
                select age range
              </option>
              {ageRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          <div className='space-y-2'>
            <label className='text-lg font-bold text-black ml-1'>
              what is your gender?
            </label>
            <select
              className={`${inputClasses} cursor-pointer ${
                formData.gender === '' ? 'text-gray-400' : 'text-black'
              }`}
              value={formData.gender}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  gender: e.target.value as typeof formData.gender,
                })
              }
            >
              <option value='' disabled>
                select your gender
              </option>
              <option value='MALE'>male</option>
              <option value='FEMALE'>female</option>
              <option value='NON_BINARY'>non-binary</option>
              <option value='OTHER'>other</option>
              <option value='PREFER_NOT_TO_SAY'>prefer not to say</option>
            </select>
          </div>

          <div className='space-y-3'>
            <label className='text-lg font-bold text-black ml-1'>
              what would you like help with?
            </label>
            <p className='text-xs text-gray-400 ml-1'>select up to 3 topics</p>
            <div className='flex flex-wrap gap-2'>
              {keywords.map((word) => {
                const isSelected = selectedKeywords.includes(word)
                return (
                  <button
                    key={word}
                    type='button'
                    onClick={() => toggleKeyword(word)}
                    className={`px-4 py-2 rounded-full border text-xs transition-all ${
                      isSelected
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-gray-500 border-gray-100'
                    }`}
                  >
                    {word.toLowerCase()}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </main>

      <footer className='w-full max-w-md mt-10 pb-10'>
        <Button onClick={handleContinue} disabled={!isFormValid}>
          continue
        </Button>
      </footer>
    </div>
  )
}
