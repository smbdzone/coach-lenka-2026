import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-guard";
import { transporter, FROM_ADDRESS } from "@/lib/mailer";

export async function POST(req: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { recipients, subject, body } = await req.json();

    if (!Array.isArray(recipients) || recipients.length === 0) {
      return NextResponse.json({ error: "Recipients required" }, { status: 400 });
    }

    // With several recipients, send To: the sender and put clients in BCC
    // so they never see each other's addresses.
    const mailOptions =
      recipients.length === 1
        ? { from: FROM_ADDRESS, to: recipients[0], subject, text: body }
        : {
            from: FROM_ADDRESS,
            to: process.env.EMAIL_USER,
            bcc: recipients,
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
