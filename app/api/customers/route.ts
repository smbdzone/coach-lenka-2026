import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, lastName, email, interest, workoutType, bodyType } = body;

    if (!fullName || !lastName || !email) {
      return NextResponse.json(
        { error: "Full name, last name and email are required" },
        { status: 400 }
      );
    }

    const customer = await prisma.customer.create({
      data: { fullName, lastName, email, interest, workoutType, bodyType },
    });

    // ✅ Send email to admin from environment variable
    await sendMail(
      process.env.ADMIN_EMAIL!,
      "New Customer Signup",
      `A new customer signed up:
       Name: ${fullName} ${lastName}
       Email: ${email}
       Interest: ${interest}
       Workout Type: ${workoutType}
       Body Type: ${bodyType}`
    );

    return NextResponse.json(customer);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
