import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail, getAdminNotifyEmail } from "@/lib/mailer";
import { requireAdmin } from "@/lib/auth-guard";
import { limitRequest } from "@/lib/rate-limit";
import {
  getBookingsForDay,
  isSlotTaken,
  SLOT_TAKEN_MESSAGE,
} from "@/lib/booking-slots";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const appointments = await prisma.pendingAppointment.findMany({
  orderBy: { createdAt: "desc" },
});
    return NextResponse.json(appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json(
      { error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const limited = limitRequest(request, "booking-class");
  if (limited) return limited;

  try {
    const body = await request.json();
    const { name, email, phone, sessions, message, startDate, classTitle, time, price } =
      body;

    // Validation
    if (!name || !email || !sessions || !classTitle || !startDate || !price) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Double-booking check (only bookings with a specific time slot)
    if (time) {
      const day = await getBookingsForDay(startDate);
      if (!day) {
        return NextResponse.json({ error: "Invalid date" }, { status: 400 });
      }
      if (isSlotTaken(day, time, classTitle)) {
        return NextResponse.json({ error: SLOT_TAKEN_MESSAGE }, { status: 409 });
      }
    }

    // Save to DB
    const appointment = await prisma.pendingAppointment.create({
      data: {
        name,
        email,
        phone,
        sessions: parseInt(sessions, 10),
        classTitle,
        startDate: new Date(startDate),
        time,
        price,
        message,
      },
    });

    // ✅ Email to admin. The booking is already saved, so a mail failure is
    // logged but never reported to the customer.
    try {
      await sendMail(
        getAdminNotifyEmail(),
        "📅 New Appointment Booking",
        `A new appointment has been booked:

      Class: ${classTitle}
      Name: ${name}
      Email: ${email}
      Phone: ${phone || "N/A"}
      Sessions: ${sessions}
      Time: ${time || "N/A"}
      Start Date: ${new Date(startDate).toLocaleDateString()}
      Price: ${price}
      Message: ${message}
      `
      );
    } catch (mailError) {
      console.error("Booking saved but notification email failed:", mailError);
    }

    return NextResponse.json(appointment);
  } catch (error) {
    console.error("Error saving appointment:", error);
    return NextResponse.json(
      { error: "Failed to save booking" },
      { status: 500 }
    );
  }
}
