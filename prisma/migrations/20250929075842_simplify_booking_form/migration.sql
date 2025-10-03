/*
  Warnings:

  - You are about to drop the column `preferredDays` on the `PendingAppointment` table. All the data in the column will be lost.
  - You are about to drop the column `preferredTimes` on the `PendingAppointment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."PendingAppointment" DROP COLUMN "preferredDays",
DROP COLUMN "preferredTimes";
