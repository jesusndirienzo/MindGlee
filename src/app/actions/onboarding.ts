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

// New fetcher to get only the topics selected by the user in order
export async function getUserSelectedTopics(userId: string) {
  try {
    const userSituations = await prisma.userSituation.findMany({
      where: { userId },
      orderBy: { priority: 'asc' },
      include: { situationTopic: true },
    })

    const topics = userSituations.map((us) => ({
      ...us.situationTopic,
      priority: us.priority,
      anxietyLevel: us.anxietyLevel,
    }))

    return { success: true, data: topics }
  } catch (error) {
    console.error('Error fetching user selected topics:', error)
    return { success: false, error: 'Failed to fetch user topics' }
  }
}

export async function getDimensions() {
  try {
    // TODO: Change this fetch to get them from Sanity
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

// Updated to use the new UserSituation pivot table
export async function saveUserSituations(userId: string, topicIds: string[]) {
  try {
    // 1. Delete existing selections for this user to avoid conflicts
    await prisma.userSituation.deleteMany({
      where: { userId },
    })

    // 2. Create the new relations with priority metadata
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        userSituations: {
          create: topicIds.map((id, index) => ({
            situationTopicId: id,
            priority: index + 1, // Store 1, 2, 3
          })),
        },
      },
    })

    revalidatePath('/onboarding/support')
    return { success: true, data: user }
  } catch (error) {
    console.error('Error saving user situations:', error)
    return { success: false, error: 'Failed to save situations' }
  }
}

// New action to update the anxiety level for a specific topic
export async function updateSituationAnxiety(
  userId: string,
  topicId: string,
  level: number
) {
  try {
    await prisma.userSituation.update({
      where: {
        userId_situationTopicId: {
          userId,
          situationTopicId: topicId,
        },
      },
      data: {
        anxietyLevel: level,
      },
    })
    return { success: true }
  } catch (error) {
    console.error('Error updating anxiety level:', error)
    return { success: false }
  }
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
