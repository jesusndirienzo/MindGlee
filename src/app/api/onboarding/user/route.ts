import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { Gender, AgeRange } from '@prisma/client'

const ageMapping: Record<string, AgeRange> = {
  'Under 18': 'UNDER_18',
  '18-24': 'FROM_18_TO_24',
  '25-34': 'FROM_25_TO_34',
  '35-44': 'FROM_35_TO_44',
  '45-54': 'FROM_45_TO_54',
  '55-64': 'FROM_55_TO_64',
  '65+': 'OVER_65',
}

// Reverse mapping for display
const reverseAgeMapping: Record<string, string> = Object.fromEntries(
  Object.entries(ageMapping).map(([key, value]) => [value, key])
)

function formatUserResponse(user: any) {
  if (!user) return null

  // Extraemos la última evaluación (si existe) del array que devuelve Prisma
  const lastAssessment = user.anxietyAssessments?.[0] || null

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    ageRange: user.ageRange ? reverseAgeMapping[user.ageRange] : null,
    gender: user.gender,
    location: user.location,
    helpContext: user.helpContext,
    createdAt: user.createdAt,
<<<<<<< HEAD
    userSituations: user.situationTopics,
=======
    // Transformar userSituations en un array de topics con metadata
    situationTopics:
      user.userSituations?.map((us: any) => ({
        id: us.situationTopic.id,
        sanityId: us.situationTopic.sanityId,
        name: us.situationTopic.name,
        title: us.situationTopic.title,
        priority: us.priority,
        anxietyLevel: us.anxietyLevel,
      })) || [],
>>>>>>> main
    dimensions: user.dimensions,
    // Los dos valores que querías de la tabla de Sarah
    anxietyLevel: lastAssessment?.anxietyLevel || null,
    avoidanceLevel: lastAssessment?.avoidanceLevel || null,
  }
}

// Definimos los includes comunes para no repetir código
const commonInclude = {
<<<<<<< HEAD
  userSituations: true,
=======
  userSituations: {
    include: {
      situationTopic: true,
    },
    orderBy: {
      priority: 'asc' as const,
    },
  },
>>>>>>> main
  dimensions: true,
  anxietyAssessments: {
    orderBy: { createdAt: 'desc' as const },
    take: 1,
  },
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, name, ageRange, gender, topics, dimensions } = body

    if (!userId) {
      return NextResponse.json(
        { error: 'No user ID provided' },
        { status: 400 }
      )
    }

    // Actualizar datos básicos del usuario
    await prisma.user.update({
      where: { id: userId },
      data: {
        name: name,
        ageRange: ageRange ? ageMapping[ageRange] : undefined,
        gender: gender as Gender,
<<<<<<< HEAD
        userSituations: topics
          ? {
              set: topics.map((id: string) => ({ id })),
            }
          : undefined,
=======
>>>>>>> main
        dimensions: dimensions
          ? {
              set: dimensions.map((id: string) => ({ id })),
            }
          : undefined,
      },
    })

    // Si se enviaron topics, actualizar la tabla pivot UserSituation
    if (topics && Array.isArray(topics) && topics.length > 0) {
      // Primero, eliminar todas las situaciones existentes del usuario
      await prisma.userSituation.deleteMany({
        where: { userId },
      })

      // Después, crear las nuevas relaciones en la tabla pivot
      await prisma.userSituation.createMany({
        data: topics.map((topicId: string, index: number) => ({
          userId,
          situationTopicId: topicId,
          priority: index + 1, // La prioridad se basa en el orden del array (1, 2, 3...)
          anxietyLevel: null, // Puedes cambiar esto si recibes anxietyLevel desde el frontend
        })),
      })
    }

    // Obtener el usuario actualizado con todas sus relaciones
    const updatedUser = await prisma.user.findUnique({
      where: { id: userId },
      include: commonInclude,
    })

    return NextResponse.json(formatUserResponse(updatedUser))
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json({ error: 'Error updating user' }, { status: 500 })
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId')

  try {
    if (userId) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: commonInclude,
      })
      return NextResponse.json(formatUserResponse(user))
    }

    const allUsers = await prisma.user.findMany({
      include: commonInclude,
    })

    return NextResponse.json(allUsers.map(formatUserResponse))
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json({ error: 'Error fetching users' }, { status: 500 })
  }
}
