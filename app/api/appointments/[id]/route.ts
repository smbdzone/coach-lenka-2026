import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params;
    const appointmentId = parseInt(id, 10);

    // 1️⃣ Fetch the appointment before deleting
    const appointment = await prisma.pendingAppointment.findUnique({
      where: { id: appointmentId },
    });

    if (!appointment) {
      return NextResponse.json({ error: "Appointment not found" }, { status: 404 });
    }

    // 2️⃣ Permanently delete the appointment
    await prisma.pendingAppointment.delete({
      where: { id: appointmentId },
    });

    // 3️⃣ Return deleted appointment info (for frontend revalidation)
    return NextResponse.json({
      success: true,
      message: "Appointment permanently deleted",
      deletedAppointment: appointment,
    });
  } catch (error) {
    console.error("Error deleting appointment:", error);
    return NextResponse.json(
      { error: "Failed to delete appointment" },
      { status: 500 }
    );
  }
}
