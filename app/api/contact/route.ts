// app/api/contact/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail, getAdminNotifyEmail } from "@/lib/mailer";
import { limitRequest } from "@/lib/rate-limit";

// Empty strings from the form are stored as null
const optional = (value: unknown) =>
  typeof value === "string" && value.trim() ? value.trim() : null;

export async function POST(req: Request) {
  const limited = limitRequest(req, "contact");
  if (limited) return limited;

  try {
    const body = await req.json();

    const {
      firstName,
      lastName,
      email,
      phone,
      subject,
      package: pkg,
      time,
      day,
      message,
    } = body;

    if (!firstName || !lastName || !email || !subject) {
      return NextResponse.json(
        { error: "First name, last name, email and subject are required" },
        { status: 400 }
      );
    }

    // Save first: the visitor gets success once the message is stored
    const saved = await prisma.contactMessage.create({
      data: {
        firstName: String(firstName).trim(),
        lastName: String(lastName).trim(),
        email: String(email).trim(),
        subject: String(subject).trim(),
        phone: optional(phone),
        package: optional(pkg),
        time: optional(time),
        day: optional(day),
        message: optional(message),
      },
    });

    // Then notify the admin. A mail failure is logged, never shown to the visitor.
    try {
      await sendMail(
        getAdminNotifyEmail(),
        `New Contact Form Submission: ${subject}`,
        `
        New Contact Request
        Name: ${firstName} ${lastName}
        Email: ${email}
        Phone: ${phone || "N/A"}
        Package: ${pkg || "N/A"}
        Time: ${time || "N/A"}
        Day: ${day || "N/A"}
        Message: ${message || "N/A"}
      `
      );
    } catch (mailError) {
      console.error("Contact message saved but notification email failed:", mailError);
    }

    return NextResponse.json(
      { success: true, id: saved.id, message: "Message received!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send your message. Please try again." },
      { status: 500 }
    );
  }
}
