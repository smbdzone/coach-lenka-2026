// app/api/dashboard/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const totalClients = await prisma.customer.count();
    const pendingAppointments = await prisma.pendingAppointment.count({
      where: { status: "pending" },
    });
    const totalClasses = await prisma.class.count();
    const totalServices = await prisma.sessionBooking.count(); // using this for services for now

    return NextResponse.json({
      totalClients,
      pendingAppointments,
      totalClasses,
      totalServices,
    });
  } catch (error) {
    console.error("❌ Dashboard stats fetch error:", error);
    return NextResponse.json(
      { error: "Failed to load dashboard stats" },
      { status: 500 }
    );
  }
}
