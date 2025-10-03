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
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SessionBooking_pkey" PRIMARY KEY ("id")
);
