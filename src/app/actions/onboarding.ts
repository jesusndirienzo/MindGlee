'use server'

import prisma from '@/lib/prisma'
import { AgeRange, Gender } from '@prisma/client'
import { revalidatePath } from 'next/cache'

// FETCHERS (Reading from DB)
export async function getSituationTopics() {
  try {
    const topics = await prisma.situationTopic.findMany()
    return { success: true, data: topics }
  } catch (error) {
    console.error('Error fetching topics:', error)
    return { success: false, error: 'Failed to fetch topics' }
  }
}

export async function getDimensions() {
  try {
    const dimensions = await prisma.dimension.findMany()
    return { success: true, data: dimensions }
  } catch (error) {
    console.error('Error fetching dimensions:', error)
    return { success: false, error: 'Failed to fetch dimensions' }
  }
}

// MUTATIONS (Writing to DB)
export async function updateBasicProfile(
  userId: string,
  data: { name: string; ageRange: AgeRange; gender: Gender }
) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      name: data.name,
      ageRange: data.ageRange,
      gender: data.gender,
    },
  })
  revalidatePath('/onboarding/about-you')
  return user
}

export async function saveUserSituations(userId: string, topicIds: string[]) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      situationTopics: {
        set: topicIds.map((id) => ({ id })),
      },
    },
  })
  revalidatePath('/onboarding/support')
  return user
}

export async function saveUserDimensions(
  userId: string,
  dimensionIds: string[]
) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      dimensions: {
        set: dimensionIds.map((id) => ({ id })),
      },
    },
  })
  revalidatePath('/onboarding/select-dimensions')
  return user
}
