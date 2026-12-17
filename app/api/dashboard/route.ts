// app/api/dashboard/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const now = new Date();
    const startOfToday = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
    );

    const [
      totalCustomers,
      classBookings,
      sessionBookings,
      upcomingClassBookings,
      upcomingSessionBookings,
      activeClasses,
      classBookingsByStatus,
    ] = await Promise.all([
      prisma.customer.count(),
      prisma.pendingAppointment.count(),
      prisma.sessionBooking.count(),
      prisma.pendingAppointment.count({
        where: { startDate: { gte: startOfToday } },
      }),
      prisma.sessionBooking.count({
        where: { startDate: { gte: startOfToday } },
      }),
      prisma.class.count({
        where: { status: { equals: "active", mode: "insensitive" } },
      }),
      prisma.pendingAppointment.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
    ]);

    return NextResponse.json({
      totalCustomers,
      totalBookings: classBookings + sessionBookings,
      upcomingBookings: upcomingClassBookings + upcomingSessionBookings,
      activeClasses,
      // Class bookings (Appointments page) grouped by status
      bookingsByStatus: classBookingsByStatus.map((row) => ({
        status: row.status,
        count: row._count._all,
      })),
    });
  } catch (error) {
    console.error("❌ Dashboard stats fetch error:", error);
    return NextResponse.json(
      { error: "Failed to load dashboard stats" },
      { status: 500 }
    );
  }
}
