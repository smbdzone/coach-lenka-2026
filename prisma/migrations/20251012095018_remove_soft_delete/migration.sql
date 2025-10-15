/*
  Warnings:

  - You are about to drop the column `deleted` on the `PendingAppointment` table. All the data in the column will be lost.
  - You are about to drop the column `deletedAt` on the `PendingAppointment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."PendingAppointment" DROP COLUMN "deleted",
DROP COLUMN "deletedAt";
