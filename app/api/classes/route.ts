import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, isAdminRequest } from "@/lib/auth-guard";
import {
  normalizeClassStatus,
  withDisplayStatus,
} from "@/lib/class-status";

// Public visitors get Active classes only; a logged-in admin gets all of them.
export async function GET() {
  try {
    const isAdmin = await isAdminRequest();
    const classes = await prisma.class.findMany({
      where: isAdmin
        ? undefined
        : { status: { equals: "active", mode: "insensitive" } },
      orderBy: { createdAt: "desc" },
    });

    // no-store: never let the host/CDN or browser serve an old class list
    return NextResponse.json(classes.map(withDisplayStatus), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error: any) {
    console.error("❌ Failed to fetch classes:", error);
    return NextResponse.json(
      { error: "Failed to fetch classes" },
      { status: 500 }
    );
  }
}



export async function POST(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const { title, description, bannerUrl, imageUrl } = body;

    if (!title || !description || !bannerUrl || !imageUrl) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Optional status, any case; defaults to Active
    const status =
      body.status === undefined ? "Active" : normalizeClassStatus(body.status);
    if (!status) {
      return NextResponse.json(
        { error: "Status must be Active or Draft" },
        { status: 400 }
      );
    }

    // 🟢 Add default time slots
    const defaultTimeSlots = [
      "6AM - 7AM",
      "7AM - 8AM",
      "8AM - 9AM",
      "9AM - 10AM",
      "10AM - 11AM",
      "11AM - 12PM",
      "12PM - 1PM",
      "1PM - 2PM",
      "2PM - 3PM",
      "3PM - 4PM",
    ];

    const newClass = await prisma.class.create({
      data: {
        title,
        description,
        bannerUrl,
        imageUrl,
        status,
        timeSlots: defaultTimeSlots,
      },
    });

    return NextResponse.json(withDisplayStatus(newClass), { status: 201 });
  } catch (error) {
    console.error("Error creating class:", error);
    return NextResponse.json(
      { error: "Failed to create class" },
      { status: 500 }
    );
  }
}

