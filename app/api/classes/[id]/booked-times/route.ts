import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getBookingsForDay, isSlotTaken } from "@/lib/booking-slots";

// Returns the class's time slots that are unavailable on `date`:
// booked by this class (same classTitle) or overlapping a session booking.
// Same rule the booking POST routes use (lib/booking-slots.ts).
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
    if (isNaN(classId)) {
      return NextResponse.json({ error: "Invalid class ID" }, { status: 400 });
    }

    const cls = await prisma.class.findUnique({
      where: { id: classId },
      select: { title: true, timeSlots: true },
    });
    if (!cls) {
      return NextResponse.json({ error: "Class not found" }, { status: 404 });
    }

    const day = await getBookingsForDay(date);
    if (!day) {
      return NextResponse.json({ error: "Invalid date" }, { status: 400 });
    }

    const bookedTimes = cls.timeSlots.filter((slot) =>
      isSlotTaken(day, slot, cls.title)
    );

    return NextResponse.json(
      { bookedTimes },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("❌ Failed to fetch booked times:", error);
    return NextResponse.json(
      { error: "Failed to fetch booked times" },
      { status: 500 }
    );
  }
}
