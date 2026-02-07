-- CreateEnum
CREATE TYPE "AssessmentLevel" AS ENUM ('NOT_AT_ALL', 'SLIGHTLY', 'MODERATELY', 'VERY', 'EXTREMELY');

-- CreateTable
CREATE TABLE "AnxietyAssessment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "anxietyLevel" "AssessmentLevel" NOT NULL,
    "avoidanceLevel" "AssessmentLevel" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnxietyAssessment_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "AnxietyAssessment" ADD CONSTRAINT "AnxietyAssessment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
