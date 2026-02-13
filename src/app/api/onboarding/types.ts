import { Gender, AgeRange, AnxietyLevel, AssessmentLevel } from '@prisma/client'

export interface UserWithSituations {
  id: string
  email: string
  name: string | null
  ageRange: AgeRange | null
  gender: Gender | null
  location: string | null
  helpContext: string | null
  createdAt: Date
  userSituations: Array<{
    situationTopic: {
      id: string
      sanityId: string
      name: string
      title: string
    }
    priority: number
    anxietyLevel: number | null
  }>
  dimensions: Array<{
    id: string
    sanityId: string
    name: string
    description: string
  }>
  anxietyAssessments: Array<{
    anxietyLevel: AssessmentLevel
    avoidanceLevel: AssessmentLevel
    createdAt: Date
  }>
}
