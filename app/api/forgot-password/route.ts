import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import { sendResetEmail } from "@/lib/mailer";
import { limitRequest } from "@/lib/rate-limit";

const GENERIC_MESSAGE =
  "If this email is registered, a reset link has been sent";

export async function POST(request: Request) {
  const limited = limitRequest(request, "forgot-password");
  if (limited) return limited;

  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const admin = await prisma.admin.findUnique({ where: { email } });

    // Same response whether or not the email belongs to an admin.
    if (!admin) {
      return NextResponse.json({ message: GENERIC_MESSAGE });
    }

    // Create new token (older tokens for this admin are invalidated)
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await prisma.$transaction([
      prisma.passwordResetToken.deleteMany({ where: { adminId: admin.id } }),
      prisma.passwordResetToken.create({
        data: { token, adminId: admin.id, expiresAt },
      }),
    ]);

    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;

    // Send actual email
    await sendResetEmail(email, resetUrl);

    return NextResponse.json({ message: GENERIC_MESSAGE });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
