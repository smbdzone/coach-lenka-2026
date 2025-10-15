import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { recipients, subject, body } = await req.json();

    if (!recipients || recipients.length === 0) {
      return NextResponse.json({ error: "Recipients required" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // your Gmail
        pass: process.env.EMAIL_PASS, // app password
      },
    });

    const mailOptions = {
      from: process.env.NEXT_PUBLIC_ADMIN_EMAIL,
      to: recipients.join(","), // could be one or many
      subject,
      text: body,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      { error: "Failed to send email", details: (error as any).message },
      { status: 500 }
    );
  }
}
