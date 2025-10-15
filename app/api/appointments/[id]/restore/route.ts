import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const updated = await prisma.pendingAppointment.update({
      where: { id: Number(id) },
      data: { deleted: false, deletedAt: null, status: "pending" },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Restore failed:", error);
    return NextResponse.json(
      { error: "Failed to restore appointment" },
      { status: 500 }
    );
  }
}
