// app/api/contact/route.ts
import { NextResponse } from "next/server";
import { sendMail, getAdminNotifyEmail } from "@/lib/mailer";
import { limitRequest } from "@/lib/rate-limit";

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

    if (!firstName || !lastName || !email) {
      return NextResponse.json(
        { error: "First name, last name, and email are required" },
        { status: 400 }
      );
    }

    await sendMail(
      getAdminNotifyEmail(), // ✅ admin receives it
      `New Contact Form Submission: ${subject || "No Subject"}`,
      `
        New Contact Request
        Name: ${firstName} ${lastName}
        Email: ${email}
        Phone: ${phone}
        Package: ${pkg}
        Time: ${time || "N/A"}
        Day: ${day || "N/A"}
        Message: ${message}
      `
    );

    return NextResponse.json(
      { success: true, message: "Email sent successfully!" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
