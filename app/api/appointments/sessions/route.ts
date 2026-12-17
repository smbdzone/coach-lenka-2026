import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail, getAdminNotifyEmail } from "@/lib/mailer";
import { limitRequest } from "@/lib/rate-limit";
import { requireAdmin } from "@/lib/auth-guard";
import {
  getBookingsForDay,
  isSlotTaken,
  SLOT_TAKEN_MESSAGE,
} from "@/lib/booking-slots";

// Admin only: list session bookings, newest first
export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const bookings = await prisma.sessionBooking.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(bookings);
  } catch (error) {
    console.error("Error fetching session bookings:", error);
    return NextResponse.json(
      { error: "Failed to fetch session bookings" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const limited = limitRequest(request, "booking-session");
  if (limited) return limited;

  try {
    const body = await request.json();
    const { name, email, phone, sessions, classTitle, startDate, time, day, location, price, message } = body;

    if (!name || !email || !sessions || !classTitle || !startDate || !time || !location || !price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Double-booking check: a session blocks/is blocked by any overlapping booking that day
    const bookingsThatDay = await getBookingsForDay(startDate);
    if (!bookingsThatDay) {
      return NextResponse.json({ error: "Invalid date" }, { status: 400 });
    }
    if (isSlotTaken(bookingsThatDay, time)) {
      return NextResponse.json({ error: SLOT_TAKEN_MESSAGE }, { status: 409 });
    }

    const booking = await prisma.sessionBooking.create({
      data: {
        name,
        email,
        phone,
        sessions,
        classTitle,
        startDate: new Date(startDate),
        time,
        day,
        location,
        price,
        message,
      },
    });

    // Send mail to admin. The booking is already saved, so a mail failure is
    // logged but never reported to the customer.
    try {
      await sendMail(
        getAdminNotifyEmail(),
        "🧾 New Session Booking",
        `A new session booking has been made:

      Session: ${classTitle}
      Name: ${name}
      Email: ${email}
      Phone: ${phone || "N/A"}
      Sessions: ${sessions}
      Day: ${day || "N/A"}
      Time: ${time}
      Start Date: ${new Date(startDate).toLocaleDateString()}
      Location: ${location}
      Price: ${price}
      Message: ${message || "N/A"}
      `
      );
    } catch (mailError) {
      console.error("Session booking saved but notification email failed:", mailError);
    }

    return NextResponse.json(booking);
  } catch (error) {
    console.error("Error saving session booking:", error);
    return NextResponse.json({ error: "Failed to save session booking" }, { status: 500 });
  }
}
