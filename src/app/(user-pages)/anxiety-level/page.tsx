'use client'

export const dynamic = 'force-dynamic'

import { Suspense } from 'react'
import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import AnxietyCheck from '@/components/anxiety-level/AnxietyCheck'
import { AnxietyLevel } from '@/components/anxiety-level/AnxietyCard'
import { FixedButton } from '@/components/ui-components/FixedButton'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'

function AnxietyLevelContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selected, setSelected] = useState<AnxietyLevel | null>(null)

  const nextRoute = searchParams.get('next') || '/'

  const fromContext = searchParams.get('from') || 'general'

  const handleContinue = () => {
    if (!selected) return

    // Save to localStorage
    const records = JSON.parse(localStorage.getItem('anxiety_records') || '[]')
    records.push({
      level: selected.level,
      levelId: selected.id,
      timestamp: new Date().toISOString(),
      context: fromContext,
    })
    localStorage.setItem('anxiety_records', JSON.stringify(records))

    router.push(nextRoute)
  }

  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='flex-shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={<h1 className='title mb-5'>how are you feeling now?</h1>}
        />
      </div>

      <div className='flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-6 mt-20'>
        <AnxietyCheck selectedLevel={selected} onSelectLevel={setSelected} />
      </div>

      <div className='flex-shrink-0 sticky bottom-0'>
        <FixedButton onClick={handleContinue} disabled={!selected}>
          continue
        </FixedButton>
      </div>
    </div>
  )
}

export default function AnxietyLevelPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <AnxietyLevelContent />
    </Suspense>
  )
}
