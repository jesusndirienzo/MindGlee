import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { Gender, AgeRange } from '@prisma/client'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, name, ageRange, gender, topics } = body

    if (!userId) {
      return NextResponse.json(
        { error: 'No user ID provided' },
        { status: 400 }
      )
    }

    const ageMapping: Record<string, AgeRange> = {
      'Under 18': 'UNDER_18',
      '18-24': 'FROM_18_TO_24',
      '25-34': 'FROM_25_TO_34',
      '35-44': 'FROM_35_TO_44',
      '45-54': 'FROM_45_TO_54',
      '55-64': 'FROM_55_TO_64',
      '65+': 'OVER_65',
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: name,
        ageRange: ageMapping[ageRange],
        gender: gender as Gender,
        situationTopics: {
          set: [],
          connectOrCreate: topics.map((topic: string) => ({
            where: { sanityId: topic },
            create: {
              sanityId: topic,
              name: topic,
              title: topic,
            },
          })),
        },
      },
    })

    return NextResponse.json(updatedUser)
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
        include: { situationTopics: true },
      })
      return NextResponse.json(user)
    }
    const allUsers = await prisma.user.findMany({
      include: { situationTopics: true },
    })
    return NextResponse.json(allUsers)
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching users' }, { status: 500 })
  }
}
