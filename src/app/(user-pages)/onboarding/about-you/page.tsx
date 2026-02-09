'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { BackButton } from '@/components/ui-components/BackButton'
import { FixedButton } from '@/components/ui-components/FixedButton'
import PageLayout from '@/components/page-layout/PageLayout'
import { updateBasicProfile } from '@/app/actions/onboarding'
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
    ageRange: '' as AgeRange | '',
    gender: '' as Gender | '',
  })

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
      await updateBasicProfile(userId, {
        name: formData.name,
        ageRange: formData.ageRange as AgeRange,
        gender: formData.gender as Gender,
      })
      router.push('/onboarding/support')
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className='relative flex flex-col min-h-[100dvh] overflow-hidden'>
      <div className='flex-shrink-0'>
        <PageLayout
          leftComponent={<BackButton fallbackRoute='/onboarding' />}
          title={
            <div className='px-4 sm:px-6'>
              <h1 className='title'>a few things about you</h1>
              <p className='secondary text-black text-sm sm:text-base'>
                it helps us personalize your experience
              </p>
            </div>
          }
        />
      </div>

      <div className='flex-1 overflow-y-auto px-4 sm:px-6 pb-40'>
        <div className='w-full max-w-md mx-auto py-4 space-y-6'>
          <div className='flex flex-col gap-2'>
            <label className='text-base font-semibold text-gray-900'>
              what should we call you?
            </label>
            <input
              type='text'
              placeholder='e.g. alex, sam, jamie'
              className='w-full p-3 text-sm rounded-xl border border-gray-200 bg-transparent focus:outline-none placeholder:text-gray-400'
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className='flex flex-col gap-2'>
            <label className='text-base font-semibold text-gray-900'>
              how old are you?
            </label>
            <select
              className={`w-full p-3 text-sm rounded-xl border border-gray-200 bg-transparent focus:outline-none ${
                formData.ageRange === '' ? 'text-gray-400' : 'text-gray-900'
              }`}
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
                <option key={range} value={range} className='text-gray-900'>
                  {ageRangeLabels[range]}
                </option>
              ))}
            </select>
          </div>

          <div className='flex flex-col gap-2'>
            <label className='text-base font-semibold text-gray-900'>
              what is your gender?
            </label>
            <select
              className={`w-full p-3 text-sm rounded-xl border border-gray-200 bg-transparent focus:outline-none ${
                formData.gender === '' ? 'text-gray-400' : 'text-gray-900'
              }`}
              value={formData.gender}
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value as Gender })
              }
            >
              <option value='' disabled>
                select your gender
              </option>
              {Object.values(Gender).map((g) => (
                <option key={g} value={g} className='text-gray-900'>
                  {g.toLowerCase().replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className='flex-shrink-0 sticky bottom-0 z-50'>
        <FixedButton onClick={handleContinue} disabled={!isFormValid}>
          continue
        </FixedButton>
      </div>
    </div>
  )
}
