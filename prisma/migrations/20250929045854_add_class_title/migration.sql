/*
  Warnings:

  - Made the column `classTitle` on table `PendingAppointment` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "public"."PendingAppointment" ALTER COLUMN "classTitle" SET NOT NULL;
