'use server'

import prisma from '@/lib/prisma'
import { requireUser } from '@/lib/auth'

export async function createQuickReliefLog(reason: string, minutes: number) {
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
    const log = await prisma.quickReliefLog.create({
      data: {
        userId: user.id,
        userInput: reason,
        requestedDuration: minutes,
        llmCategory: 'pending',
        sanityActivityId: 'pending',
      },
    })

    return { success: true, data: log }
  } catch (error) {
    return { success: false, error }
  }
}
