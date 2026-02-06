'use server'

import prisma from '@/lib/prisma'
import { requireUser } from '@/lib/auth'
import { AssessmentLevel } from '@prisma/client'

export async function createAssessmentLog(
  anxietyLevel: AssessmentLevel,
  avoidanceLevel: AssessmentLevel
) {
  const user = await requireUser()

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
  })

  if (!dbUser) {
    await prisma.user.create({
      data: {
        id: user.id,
        email: user.email || '',
      },
    })
  }

  try {
    const log = await prisma.anxietyAssessment.create({
      data: {
        userId: user.id,
        anxietyLevel: anxietyLevel,
        avoidanceLevel: avoidanceLevel,
      },
    })

    return { success: true, data: log }
  } catch (error) {
    return { success: false, error }
  }
}
