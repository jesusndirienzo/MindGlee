/*
  Warnings:

  - You are about to drop the column `level` on the `AnxietyAssessment` table. All the data in the column will be lost.
  - Added the required column `anxietyLevel` to the `AnxietyAssessment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `avoidanceLevel` to the `AnxietyAssessment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "AnxietyAssessment" DROP COLUMN "level",
ADD COLUMN     "anxietyLevel" "AnxietyLevel" NOT NULL,
ADD COLUMN     "avoidanceLevel" "AnxietyLevel" NOT NULL;
