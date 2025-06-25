import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";

interface VerifyData {
  email: string;
  code: string;
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, code }: Partial<VerifyData> = await req.json();
    console.log("📩 Verify request:", email, code);

    if (!email || !code) {
      return NextResponse.json(
        { success: false, message: "Email and code are required." },
        { status: 400 },
      );
    }

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 },
      );
    }

    if (user.isVerified) {
      return NextResponse.json(
        { success: true, message: "Email is already verified." },
        { status: 200 },
      );
    }

    if (user.verificationCode !== code) {
      return NextResponse.json(
        { success: false, message: "Invalid verification code." },
        { status: 401 },
      );
    }

    // ✅ Verify the user
    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationCodeExpire = undefined;

    await user.save();

    return NextResponse.json(
      { success: true, message: "Email verified successfully." },
      { status: 200 },
    );
  } catch (error) {
    console.error("❌ Verification error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error." },
      { status: 500 },
    );
  }
}
