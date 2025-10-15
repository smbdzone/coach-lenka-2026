import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const classId = Number(id);
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");

    if (!date) {
      return NextResponse.json({ error: "Missing date parameter" }, { status: 400 });
    }

    // ✅ Fetch all booked times on that specific date (not class-specific)
    const bookings = await prisma.pendingAppointment.findMany({
      where: {
        startDate: new Date(date),
      },
      select: { time: true },
    });

    // 🟢 Extract all booked time slots
    const bookedTimes = bookings
      .map((b) => b.time)
      .filter((t): t is string => Boolean(t));

    return NextResponse.json({ bookedTimes });
  } catch (error) {
    console.error("❌ Failed to fetch booked times:", error);
    return NextResponse.json(
      { error: "Failed to fetch booked times" },
      { status: 500 }
    );
  }
}
