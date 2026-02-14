'use client'

import { usePostHog } from 'posthog-js/react'
import { useState, useCallback, useEffect } from 'react'
import { createQuickReliefLog } from '@/app/actions/quick-relief'

export type AnxietyLevel =
  | 'very-low'
  | 'low'
  | 'moderate'
  | 'high'
  | 'very-high'

export interface ExerciseSession {
  id: string
  exerciseId: string
  exerciseName: string
  beforeLevel: AnxietyLevel
  afterLevel: AnxietyLevel
  beforeValue: number
  afterValue: number
  improvement: number
  improvementPercentage: number
  wasEffective: boolean
  timestamp: string
  context?: string
  notes?: string
}

const levelToValue = (level: AnxietyLevel): number => {
  const map = {
    'very-low': 2,
    low: 4,
    moderate: 5,
    high: 7,
    'very-high': 9,
  }
  return map[level]
}

const STORAGE_KEY = 'mindglee_exercise_sessions'
const MAX_SESSIONS = 100

export function useExerciseTracking(userId?: string) {
  const posthog = usePostHog()
  const [sessions, setSessions] = useState<ExerciseSession[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadSessions()
  }, [])

  const loadSessions = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setSessions(parsed)
      }
    } catch (error) {
      console.error('Error loading sessions:', error)
    }
  }, [])

  const saveSession = useCallback(
    async (data: {
      exerciseId: string
      exerciseName: string
      beforeLevel: AnxietyLevel
      afterLevel: AnxietyLevel
      context?: string
      notes?: string
    }) => {
      setLoading(true)

      try {
        const beforeValue = levelToValue(data.beforeLevel)
        const afterValue = levelToValue(data.afterLevel)
        const improvement = beforeValue - afterValue
        const improvementPercentage = (improvement / beforeValue) * 100
        const wasEffective = improvement > 0

        const session: ExerciseSession = {
          id: `session_${Date.now()}`,
          exerciseId: data.exerciseId,
          exerciseName: data.exerciseName,
          beforeLevel: data.beforeLevel,
          afterLevel: data.afterLevel,
          beforeValue,
          afterValue,
          improvement,
          improvementPercentage,
          wasEffective,
          timestamp: new Date().toISOString(),
          context: data.context || 'general',
          notes: data.notes,
        }

        // Map anxiety level to Prisma enum
        const anxietyMap = {
          'very-low': 'SCALE_2',
          low: 'SCALE_4',
          moderate: 'SCALE_5',
          high: 'SCALE_7',
          'very-high': 'SCALE_9',
        } as const

        // 1. Save to database FIRST
        const dbResult = await createQuickReliefLog(
          data.exerciseName,
          1,
          anxietyMap[data.afterLevel]
        )

        if (!dbResult.success) {
          console.error('❌ Failed to save to database:', dbResult.error)
        } else {
          console.log('✅ Saved to database:', dbResult.data)
        }

        // 2. Save locally
        const newSessions = [session, ...sessions].slice(0, MAX_SESSIONS)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newSessions))
        setSessions(newSessions)

        // 3. Send to PostHog
        posthog?.capture('exercise_completed', {
          exercise_id: session.exerciseId,
          exercise_name: session.exerciseName,
          before_level: session.beforeLevel,
          before_value: beforeValue,
          after_level: session.afterLevel,
          after_value: afterValue,
          improvement,
          improvement_percentage: improvementPercentage,
          was_effective: wasEffective,
          context: session.context,
        })

        // 4. Update user properties
        posthog?.setPersonProperties({
          last_exercise_date: session.timestamp,
          last_exercise_name: session.exerciseName,
        })

        console.log('✅ Session saved:', session)
        return session
      } catch (error) {
        console.error('❌ Error saving session:', error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [sessions, posthog]
  )

  const getSessions = useCallback(
    (options?: { limit?: number; exerciseId?: string }) => {
      let filtered = [...sessions]

      if (options?.exerciseId) {
        filtered = filtered.filter((s) => s.exerciseId === options.exerciseId)
      }

      if (options?.limit) {
        filtered = filtered.slice(0, options.limit)
      }

      return filtered
    },
    [sessions]
  )

  const getSession = useCallback(
    (sessionId: string) => {
      return sessions.find((s) => s.id === sessionId)
    },
    [sessions]
  )

  const getStats = useCallback(() => {
    if (sessions.length === 0) {
      return {
        totalSessions: 0,
        avgImprovement: 0,
        effectivenessRate: 0,
      }
    }

    const totalSessions = sessions.length
    const avgImprovement =
      sessions.reduce((sum, s) => sum + s.improvement, 0) / totalSessions
    const effectiveSessions = sessions.filter((s) => s.wasEffective).length
    const effectivenessRate = (effectiveSessions / totalSessions) * 100

    return {
      totalSessions,
      avgImprovement: Math.round(avgImprovement * 10) / 10,
      effectivenessRate: Math.round(effectivenessRate),
    }
  }, [sessions])

  const getTopExercises = useCallback(() => {
    const exerciseMap = new Map<string, ExerciseSession[]>()

    sessions.forEach((session) => {
      const existing = exerciseMap.get(session.exerciseId) || []
      exerciseMap.set(session.exerciseId, [...existing, session])
    })

    const exerciseStats = Array.from(exerciseMap.entries()).map(
      ([exerciseId, exerciseSessions]) => {
        const totalSessions = exerciseSessions.length
        const avgImprovement =
          exerciseSessions.reduce((sum, s) => sum + s.improvement, 0) /
          totalSessions
        const effectiveSessions = exerciseSessions.filter(
          (s) => s.wasEffective
        ).length
        const effectivenessRate = (effectiveSessions / totalSessions) * 100

        return {
          exerciseId,
          exerciseName: exerciseSessions[0].exerciseName,
          totalSessions,
          avgImprovement: Math.round(avgImprovement * 10) / 10,
          effectivenessRate: Math.round(effectivenessRate),
        }
      }
    )

    return exerciseStats.sort(
      (a, b) => b.effectivenessRate - a.effectivenessRate
    )
  }, [sessions])

  const clearSessions = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setSessions([])
    console.log('🗑️ All sessions cleared')
  }, [])

  return {
    sessions,
    loading,
    saveSession,
    getSessions,
    getSession,
    getStats,
    getTopExercises,
    clearSessions,
  }
}
