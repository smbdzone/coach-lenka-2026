import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail, getAdminNotifyEmail } from "@/lib/mailer";
import { requireAdmin } from "@/lib/auth-guard";
import { limitRequest } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = limitRequest(request, "customer-signup");
  if (limited) return limited;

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

    // ✅ Send email to admin. The sign-up is already saved, so a mail failure is
    // logged but never reported to the customer.
    try {
      await sendMail(
        getAdminNotifyEmail(),
        "New Customer Signup",
        `A new customer signed up:
       Name: ${fullName} ${lastName}
       Email: ${email}
       Interest: ${interest}
       Workout Type: ${workoutType}
       Body Type: ${bodyType}`
      );
    } catch (mailError) {
      console.error("Customer saved but notification email failed:", mailError);
    }

    return NextResponse.json(customer);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}


export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const customers = await prisma.customer.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(customers);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch customers" },
      { status: 500 }
    );
  }
}
