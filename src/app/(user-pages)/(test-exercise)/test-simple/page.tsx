'use client'

import {
  useExerciseTracking,
  type AnxietyLevel,
} from '@/app/hooks/useExerciseTracking'
import { useState } from 'react'

export default function TestSimplePage() {
  const {
    saveSession,
    getSessions,
    getStats,
    getTopExercises,
    clearSessions,
    loading,
  } = useExerciseTracking()

  const [beforeLevel, setBeforeLevel] = useState<AnxietyLevel>('high')
  const [afterLevel, setAfterLevel] = useState<AnxietyLevel>('moderate')

  const levels: AnxietyLevel[] = [
    'very-low',
    'low',
    'moderate',
    'high',
    'very-high',
  ]

  const handleSaveSession = () => {
    try {
      saveSession({
        exerciseId: 'breathing-4-7-8',
        exerciseName: '4-7-8 Breathing',
        beforeLevel,
        afterLevel,
        context: 'test',
      })
      alert('✅ Session saved! Check console and PostHog dashboard')
    } catch (error) {
      alert('❌ Error: ' + error)
    }
  }

  const handleShowSessions = () => {
    const sessions = getSessions({ limit: 10 })
    console.log('📋 Sessions:', sessions)
    alert(`Found ${sessions.length} sessions. Check console for details.`)
  }

  const handleShowStats = () => {
    const stats = getStats()
    console.log('📊 Stats:', stats)
    alert(
      `Total: ${stats.totalSessions}\nAvg Improvement: ${stats.avgImprovement}\nEffectiveness: ${stats.effectivenessRate}%`
    )
  }

  const handleShowTop = () => {
    const top = getTopExercises()
    console.log('🏆 Top Exercises:', top)
    alert(`Top exercises (${top.length}). Check console for details.`)
  }

  const handleClear = () => {
    if (confirm('Are you sure? This will delete all sessions.')) {
      clearSessions()
      alert('🗑️ All sessions cleared')
    }
  }

  return (
    <div className='p-8 space-y-6 max-w-2xl mx-auto'>
      <h1 className='text-3xl font-bold'>Simple Exercise Tracking Test</h1>

      <div className='bg-blue-50 border border-blue-200 p-4 rounded-lg'>
        <p className='text-sm text-blue-800'>
          ✨ This version uses <strong>localStorage + PostHog</strong> only. No
          database required!
        </p>
      </div>

      {/* Anxiety Level Selectors */}
      <div className='space-y-4'>
        <div>
          <label className='block text-sm font-medium mb-2'>
            Before Exercise
          </label>
          <div className='flex gap-2'>
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setBeforeLevel(level)}
                className={`px-4 py-2 rounded text-sm ${
                  beforeLevel === level
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className='block text-sm font-medium mb-2'>
            After Exercise
          </label>
          <div className='flex gap-2'>
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setAfterLevel(level)}
                className={`px-4 py-2 rounded text-sm ${
                  afterLevel === level
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className='grid grid-cols-2 gap-4'>
        <button
          onClick={handleSaveSession}
          disabled={loading}
          className='bg-blue-600 text-white px-6 py-3 rounded-lg disabled:opacity-50 hover:bg-blue-700'
        >
          {loading ? 'Saving...' : '💾 Save Session'}
        </button>

        <button
          onClick={handleShowSessions}
          className='bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700'
        >
          📋 Show Sessions
        </button>

        <button
          onClick={handleShowStats}
          className='bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700'
        >
          📊 Show Stats
        </button>

        <button
          onClick={handleShowTop}
          className='bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700'
        >
          🏆 Top Exercises
        </button>

        <button
          onClick={handleClear}
          className='col-span-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700'
        >
          🗑️ Clear All Sessions
        </button>
      </div>
    </div>
  )
}
