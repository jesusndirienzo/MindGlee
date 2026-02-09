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
  return {
    ...user,
    ageRange: user.ageRange ? reverseAgeMapping[user.ageRange] : null
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, name, ageRange, gender, topics, dimensions } = body

    if (!userId) {
      return NextResponse.json({ error: 'No user ID provided' }, { status: 400 })
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: name,
        ageRange: ageRange ? ageMapping[ageRange] : undefined,
        gender: gender as Gender,
        situationTopics: topics ? {
          set: topics.map((id: string) => ({ id }))
        } : undefined,
        dimensions: dimensions ? {
          set: dimensions.map((id: string) => ({ id }))
        } : undefined,
      },
      include: {
        situationTopics: true,
        dimensions: true
      }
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
        include: { 
          situationTopics: true, 
          dimensions: true 
        },
      })
      return NextResponse.json(formatUserResponse(user))
    }
    const allUsers = await prisma.user.findMany({
      include: { 
        situationTopics: true, 
        dimensions: true 
      },
    })
    return NextResponse.json(allUsers.map(formatUserResponse))
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching users' }, { status: 500 })
  }
}