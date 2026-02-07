-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'NON_BINARY', 'OTHER', 'PREFER_NOT_TO_SAY');

-- CreateEnum
CREATE TYPE "AssessmentLevel" AS ENUM ('NOT_AT_ALL', 'SLIGHTLY', 'MODERATELY', 'VERY', 'EXTREMELY');

-- CreateEnum
CREATE TYPE "AgeRange" AS ENUM ('UNDER_18', 'FROM_18_TO_24', 'FROM_25_TO_34', 'FROM_35_TO_44', 'FROM_45_TO_54', 'FROM_55_TO_64', 'OVER_65');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "ageRange" "AgeRange",
    "gender" "Gender",
    "location" TEXT,
    "helpContext" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SituationTopic" (
    "id" TEXT NOT NULL,
    "sanityId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "title" TEXT NOT NULL,

    CONSTRAINT "SituationTopic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnxietyLog" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "coordinateX" DOUBLE PRECISION NOT NULL,
    "coordinateY" DOUBLE PRECISION NOT NULL,
    "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnxietyLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JourneyPreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "dimensionId" TEXT NOT NULL,

    CONSTRAINT "JourneyPreference_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "QuickReliefLog" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "userInput" TEXT NOT NULL,
    "llmCategory" TEXT NOT NULL,
    "requestedDuration" INTEGER,
    "sanityActivityId" TEXT NOT NULL,
    "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "QuickReliefLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JourneyLog" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "sanityActivityId" TEXT NOT NULL,
    "duration" INTEGER,
    "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "JourneyLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnxietyAssessment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "anxietyLevel" "AssessmentLevel" NOT NULL,
    "avoidanceLevel" "AssessmentLevel" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnxietyAssessment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_SituationTopicToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_SituationTopicToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "SituationTopic_sanityId_key" ON "SituationTopic"("sanityId");

-- CreateIndex
CREATE UNIQUE INDEX "JourneyPreference_userId_dimensionId_key" ON "JourneyPreference"("userId", "dimensionId");

-- CreateIndex
CREATE INDEX "_SituationTopicToUser_B_index" ON "_SituationTopicToUser"("B");

-- AddForeignKey
ALTER TABLE "AnxietyLog" ADD CONSTRAINT "AnxietyLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JourneyPreference" ADD CONSTRAINT "JourneyPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuickReliefLog" ADD CONSTRAINT "QuickReliefLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JourneyLog" ADD CONSTRAINT "JourneyLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AnxietyAssessment" ADD CONSTRAINT "AnxietyAssessment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_SituationTopicToUser" ADD CONSTRAINT "_SituationTopicToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "SituationTopic"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_SituationTopicToUser" ADD CONSTRAINT "_SituationTopicToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
