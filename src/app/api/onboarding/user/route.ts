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
    situationTopics: user.situationTopics,
    dimensions: user.dimensions,
    // Los dos valores que querías de la tabla de Sarah
    anxietyLevel: lastAssessment?.anxietyLevel || null,
    avoidanceLevel: lastAssessment?.avoidanceLevel || null,
  }
}

// Definimos los includes comunes para no repetir código
const commonInclude = {
  situationTopics: true,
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

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: name,
        ageRange: ageRange ? ageMapping[ageRange] : undefined,
        gender: gender as Gender,
        situationTopics: topics
          ? {
              set: topics.map((id: string) => ({ id })),
            }
          : undefined,
        dimensions: dimensions
          ? {
              set: dimensions.map((id: string) => ({ id })),
            }
          : undefined,
      },
      include: commonInclude,
    })

    return NextResponse.json(formatUserResponse(updatedUser))
  } catch (error) {
    console.error(error)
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
    console.error(error)
    return NextResponse.json({ error: 'Error fetching users' }, { status: 500 })
  }
}
