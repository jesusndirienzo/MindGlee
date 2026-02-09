'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { BackButton } from '@/components/back-button/back-button'
import { Button } from '@/components/ui/button'
import { createClient } from '@/utils/supabase/client'
import { updateBasicProfile } from '@/app/actions/onboarding' // Action imported
import { AgeRange, Gender } from '@prisma/client'

const ageRangeLabels: Record<AgeRange, string> = {
  UNDER_18: 'Under 18',
  FROM_18_TO_24: '18-24',
  FROM_25_TO_34: '25-34',
  FROM_35_TO_44: '35-44',
  FROM_45_TO_54: '45-54',
  FROM_55_TO_64: '55-64',
  OVER_65: '65+',
}

export default function AboutYouPage() {
  const router = useRouter()
  const supabase = createClient()

  const [userId, setUserId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    ageRange: '' as AgeRange | '', // Matches Prisma Enum
    gender: '' as Gender | '', // Matches Prisma Enum
  })

  // AgeRange mapping for the select
  const ageRangeOptions = Object.values(AgeRange)

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) setUserId(user.id)
    }
    getUser()
  }, [supabase])

  const isFormValid = formData.name && formData.ageRange && formData.gender

  const handleContinue = async () => {
    if (!isFormValid || !userId) return

    try {
      // Logic replaced with Server Action
      await updateBasicProfile(userId, {
        name: formData.name,
        ageRange: formData.ageRange as AgeRange,
        gender: formData.gender as Gender,
      })

      router.push('/onboarding/support') // Updated route
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div>
      <header>
        <BackButton fallbackRoute='/onboarding' />
      </header>

      <main>
        {/* Texts updated according to wireframe */}
        <h1>a few things about you</h1>
        <p>it helps us personalize your experience</p>

        <div>
          <div>
            <label>what should we call you?</label>
            <input
              type='text'
              placeholder='e.g. alex, sam, jamie'
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div>
            <label>how old are you?</label>
            <select
              value={formData.ageRange}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  ageRange: e.target.value as AgeRange,
                })
              }
            >
              <option value='' disabled>
                type your age here
              </option>
              {ageRangeOptions.map((range) => (
                <option key={range} value={range}>
                  {ageRangeLabels[range]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>what is your gender?</label>
            <select
              value={formData.gender}
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value as Gender })
              }
            >
              <option value='' disabled>
                select your gender
              </option>
              {Object.values(Gender).map((g) => (
                <option key={g} value={g}>
                  {g.toLowerCase().replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>
      </main>

      <footer>
        <Button onClick={handleContinue} disabled={!isFormValid}>
          continue
        </Button>
      </footer>
    </div>
  )
}
