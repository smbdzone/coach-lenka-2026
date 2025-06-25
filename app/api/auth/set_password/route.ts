import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";

interface ResetPasswordData {
  token: string;
  newPassword: string;
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { token, newPassword }: Partial<ResetPasswordData> = await req.json();

    if (!token || !newPassword) {
      return NextResponse.json(
        { success: false, message: "Token and new password are required." },
        { status: 400 },
      );
    }

    const user = await User.findOne({
      resetToken: token,
      resetTokenExpire: { $gt: new Date() },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Invalid or expired token." },
        { status: 400 },
      );
    }

    // ✅ This will trigger the pre-save hook to hash the password
    user.password = newPassword;
    user.resetToken = "";
    user.resetTokenExpire = undefined;

    await user.save();

    return NextResponse.json(
      { success: true, message: "Password reset successful." },
      { status: 200 },
    );
  } catch (error) {
    console.error("🔴 Reset Password Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error." },
      { status: 500 },
    );
  }
}
