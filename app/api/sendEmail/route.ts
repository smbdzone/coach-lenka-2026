import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { requireAdmin } from "@/lib/auth-guard";

export async function POST(req: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { recipients, subject, body } = await req.json();

    if (!Array.isArray(recipients) || recipients.length === 0) {
      return NextResponse.json({ error: "Recipients required" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // your Gmail
        pass: process.env.EMAIL_PASS, // app password
      },
    });

    const sender = process.env.NEXT_PUBLIC_ADMIN_EMAIL || process.env.EMAIL_USER;

    // With several recipients, send To: the sender and put clients in BCC
    // so they never see each other's addresses.
    const mailOptions =
      recipients.length === 1
        ? { from: sender, to: recipients[0], subject, text: body }
        : { from: sender, to: sender, bcc: recipients, subject, text: body };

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
