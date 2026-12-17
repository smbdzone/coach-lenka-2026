import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail, getAdminNotifyEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, sessions, classTitle, startDate, time, day, location, price, message } = body;

    if (!name || !email || !sessions || !classTitle || !startDate || !time || !location || !price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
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

    // Send mail to admin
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

    return NextResponse.json(booking);
  } catch (error) {
    console.error("Error saving session booking:", error);
    return NextResponse.json({ error: "Failed to save session booking" }, { status: 500 });
  }
}
