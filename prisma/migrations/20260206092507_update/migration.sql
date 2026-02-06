/*
  Warnings:

  - Changed the type of `anxietyLevel` on the `AnxietyAssessment` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `avoidanceLevel` on the `AnxietyAssessment` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "AssessmentLevel" AS ENUM ('NOT_AT_ALL', 'SLIGHTLY', 'MODERATELY', 'VERY', 'EXTREMELY');

-- AlterTable
ALTER TABLE "AnxietyAssessment" DROP COLUMN "anxietyLevel",
ADD COLUMN     "anxietyLevel" "AssessmentLevel" NOT NULL,
DROP COLUMN "avoidanceLevel",
ADD COLUMN     "avoidanceLevel" "AssessmentLevel" NOT NULL;

-- DropEnum
DROP TYPE "AnxietyLevel";
