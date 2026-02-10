-- CreateTable
CREATE TABLE "Dimension" (
    "id" TEXT NOT NULL,
    "sanityId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Dimension_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_DimensionToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_DimensionToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Dimension_sanityId_key" ON "Dimension"("sanityId");

-- CreateIndex
CREATE INDEX "_DimensionToUser_B_index" ON "_DimensionToUser"("B");

-- AddForeignKey
ALTER TABLE "_DimensionToUser" ADD CONSTRAINT "_DimensionToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "Dimension"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DimensionToUser" ADD CONSTRAINT "_DimensionToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
