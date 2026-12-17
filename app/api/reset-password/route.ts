import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { limitRequest } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = limitRequest(request, "reset-password");
  if (limited) return limited;

  try {
    const { token, password } = await request.json();

    if (!token || !password)
      return NextResponse.json({ error: "Missing token or password" }, { status: 400 });

    const resetToken = await prisma.passwordResetToken.findUnique({ where: { token } });

    if (!resetToken || resetToken.expiresAt < new Date()) {
      return NextResponse.json({ error: "Token expired or invalid" }, { status: 400 });
    }

    const hashed = await bcrypt.hash(password, 10);

    // Update the password and consume the token in one transaction. If the token
    // was already used by a concurrent request, the delete fails and the update rolls back.
    await prisma.$transaction([
      prisma.admin.update({
        where: { id: resetToken.adminId },
        data: { password: hashed },
      }),
      prisma.passwordResetToken.delete({ where: { token } }),
    ]);

    return NextResponse.json({ message: "Password reset successful" });
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
