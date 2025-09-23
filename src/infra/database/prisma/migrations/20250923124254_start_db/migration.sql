-- CreateEnum
CREATE TYPE "public"."StatusEnum" AS ENUM ('NEW', 'IN_CONTACT', 'CONVERTED');

-- CreateTable
CREATE TABLE "public"."lead" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "status" "public"."StatusEnum" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "lead_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "lead_uuid_key" ON "public"."lead"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "lead_email_key" ON "public"."lead"("email");
