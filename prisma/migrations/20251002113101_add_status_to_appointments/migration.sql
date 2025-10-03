-- AlterTable
ALTER TABLE "public"."PendingAppointment" ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'pending';

-- AlterTable
ALTER TABLE "public"."SessionBooking" ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'pending';
