/*
  Warnings:

  - The primary key for the `Class` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Class` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Made the column `bannerUrl` on table `Class` required. This step will fail if there are existing NULL values in that column.
  - Made the column `imageUrl` on table `Class` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "public"."Class" DROP CONSTRAINT "Class_pkey",
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'active',
ADD COLUMN     "timeSlots" TEXT[] DEFAULT ARRAY[]::TEXT[],
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "bannerUrl" SET NOT NULL,
ALTER COLUMN "imageUrl" SET NOT NULL,
ADD CONSTRAINT "Class_pkey" PRIMARY KEY ("id");

-- CreateTable
CREATE TABLE "public"."SessionBooking" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "sessions" TEXT NOT NULL,
    "classTitle" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "time" TEXT NOT NULL,
    "day" TEXT,
    "location" TEXT NOT NULL,
    "price" TEXT NOT NULL,
    "message" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SessionBooking_pkey" PRIMARY KEY ("id")
);
