-- CreateTable
CREATE TABLE "JournalEntries" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "journeyLogId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "JournalEntries_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "JournalEntries" ADD CONSTRAINT "JournalEntries_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JournalEntries" ADD CONSTRAINT "JournalEntries_journeyLogId_fkey" FOREIGN KEY ("journeyLogId") REFERENCES "JourneyLog"("id") ON DELETE CASCADE ON UPDATE CASCADE;
