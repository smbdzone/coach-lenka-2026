import User from "@/models/User";
import { NextResponse, NextRequest } from "next/server";
import connectDB from "@/lib/db";

interface LoginData {
  email: string;
  password: string;
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = (await req.json()) as Partial<LoginData>;
    console.log(body);

    if (!body.email || !body.password) {
      return NextResponse.json(
        { success: false, message: "Email and password are required." },
        { status: 400 },
      );
    }

    const email: string = body.email;

    console.log(email, body.password);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ message: "Invalid email" }, { status: 400 });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !user.isVerified) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid credentials or unverified email.",
        },
        { status: 401 },
      );
    }

    const isMatch = await user.isPasswordCorrect(body.password);

    console.log("Password match:", isMatch);
    if (!isMatch) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials." },
        { status: 401 },
      );
    }

    const token: string = await user.generateJwtToken();

    // ✅ Use NextResponse to set the cookie
    const response = NextResponse.json(
      { success: true, message: "Login successful.", redirectTo: "/" },
      { status: 200 },
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
