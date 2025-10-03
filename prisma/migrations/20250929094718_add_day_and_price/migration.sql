-- AlterTable
ALTER TABLE "public"."PendingAppointment" ADD COLUMN     "day" TEXT,
ADD COLUMN     "price" TEXT NOT NULL DEFAULT '0',
ADD COLUMN     "time" TEXT,
ALTER COLUMN "sessions" SET DATA TYPE TEXT,
ALTER COLUMN "startDate" DROP NOT NULL;
