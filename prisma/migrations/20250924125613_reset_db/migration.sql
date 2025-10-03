-- DropIndex
DROP INDEX "public"."Customer_email_key";

-- CreateTable
CREATE TABLE "public"."PendingAppointment" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "sessions" INTEGER NOT NULL,
    "preferredDays" TEXT[],
    "preferredTimes" TEXT[],
    "startDate" TIMESTAMP(3) NOT NULL,
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PendingAppointment_pkey" PRIMARY KEY ("id")
);
