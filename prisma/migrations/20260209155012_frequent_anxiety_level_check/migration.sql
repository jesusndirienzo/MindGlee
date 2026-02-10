/*
  Warnings:

  - You are about to drop the column `userInput` on the `QuickReliefLog` table. All the data in the column will be lost.
  - Added the required column `anxietyLevel` to the `QuickReliefLog` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "AnxietyLevel" AS ENUM ('SCALE_1', 'SCALE_2', 'SCALE_3', 'SCALE_4', 'SCALE_5', 'SCALE_6', 'SCALE_7', 'SCALE_8', 'SCALE_9', 'SCALE_10');

-- AlterTable
ALTER TABLE "QuickReliefLog" DROP COLUMN "userInput",
ADD COLUMN     "anxietyLevel" "AnxietyLevel" NOT NULL;
