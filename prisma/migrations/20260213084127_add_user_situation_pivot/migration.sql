/*
  Warnings:

  - You are about to drop the `_SituationTopicToUser` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_SituationTopicToUser" DROP CONSTRAINT "_SituationTopicToUser_A_fkey";

-- DropForeignKey
ALTER TABLE "_SituationTopicToUser" DROP CONSTRAINT "_SituationTopicToUser_B_fkey";

-- DropTable
DROP TABLE "_SituationTopicToUser";

-- CreateTable
CREATE TABLE "UserSituation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "situationTopicId" TEXT NOT NULL,
    "priority" INTEGER NOT NULL,
    "anxietyLevel" INTEGER,

    CONSTRAINT "UserSituation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UserSituation_userId_situationTopicId_key" ON "UserSituation"("userId", "situationTopicId");

-- AddForeignKey
ALTER TABLE "UserSituation" ADD CONSTRAINT "UserSituation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserSituation" ADD CONSTRAINT "UserSituation_situationTopicId_fkey" FOREIGN KEY ("situationTopicId") REFERENCES "SituationTopic"("id") ON DELETE CASCADE ON UPDATE CASCADE;
