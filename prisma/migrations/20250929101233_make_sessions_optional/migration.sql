/*
  Warnings:

  - The `sessions` column on the `PendingAppointment` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "public"."PendingAppointment" DROP COLUMN "sessions",
ADD COLUMN     "sessions" INTEGER;
