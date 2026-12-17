import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail, getAdminNotifyEmail } from "@/lib/mailer";
import { requireAdmin } from "@/lib/auth-guard";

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

    // ✅ Email to admin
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

    return NextResponse.json(appointment);
  } catch (error) {
    console.error("Error saving appointment:", error);
    return NextResponse.json(
      { error: "Failed to save booking" },
      { status: 500 }
    );
  }
}
