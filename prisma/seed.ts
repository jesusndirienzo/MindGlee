import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import { createClient } from 'next-sanity'
import * as dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

// 1. Setup connection Pool
const pool = new Pool({
  connectionString: process.env.DIRECT_URL || process.env.DATABASE_URL,
})

// 2. Configure Adapter for Prisma v7
const adapter = new PrismaPg(pool)

// 3. Instantiate PrismaClient with the adapter
const prisma = new PrismaClient({ adapter })

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2024-01-01',
  useCdn: false,
})

async function main() {
  console.log('🌱🌱🌱 Starting synchronization...🌱🌱🌱')

  await prisma.situationTopic.deleteMany({})
  await prisma.dimension.deleteMany({})

  const topics = await sanityClient.fetch(
    `*[_type == "situationTopic"]{ _id, name, title }`
  )
  for (const topic of topics) {
    await prisma.situationTopic.upsert({
      where: { sanityId: topic._id },
      update: { name: topic.name, title: topic.title },
      create: { sanityId: topic._id, name: topic.name, title: topic.title },
    })
  }

  const dimensions = await sanityClient.fetch(
    `*[_type == "dimension"]{ _id, name, description }`
  )
  for (const dim of dimensions) {
    await prisma.dimension.upsert({
      where: { sanityId: dim._id },
      update: { name: dim.name, description: dim.description || '' },
      create: {
        sanityId: dim._id,
        name: dim.name,
        description: dim.description || '',
      },
    })
  }

  console.log('✅✅✅ Seed is sync with DB now!✅✅✅')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
