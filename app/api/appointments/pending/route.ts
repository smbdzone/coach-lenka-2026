import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";

export async function GET() {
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
    const { 
      name, 
      email, 
      phone, 
      sessions, 
      startDate, 
      message, 
      classTitle,
      day,
      time,
      price
    } = body;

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
        classTitle,
        email,
        phone,
        sessions: parseInt(sessions, 10),
        startDate: new Date(startDate),
        day,
        time,
        price,
        message,
      },
    });

    // ✅ Send email to admin
    await sendMail(
      process.env.ADMIN_EMAIL!,
      "📅 New Appointment Booking",
      `A new appointment has been booked:
      
      Class: ${classTitle}
      Name: ${name}
      Email: ${email}
      Phone: ${phone || "N/A"}
      Sessions: ${sessions}
      Day: ${day || "N/A"}
      Time: ${time || "N/A"}
      Start Date: ${new Date(startDate).toLocaleDateString()}
      Price: ${price}
      Message: ${message || "N/A"}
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
