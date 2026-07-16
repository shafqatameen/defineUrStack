-- CreateTable
CREATE TABLE "Blueprint" (
    "id" TEXT NOT NULL,
    "stackSelection" JSONB NOT NULL,
    "archParams" JSONB NOT NULL,
    "generationMode" TEXT NOT NULL,
    "generatedOutput" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Blueprint_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StackOption" (
    "id" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,

    CONSTRAINT "StackOption_pkey" PRIMARY KEY ("id")
);
