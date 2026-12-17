import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { requireAdmin } from "@/lib/auth-guard";

// Never return the password hash. (The Admin model has no `role` column.)
const adminSelect = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
} as const;

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const admins = await prisma.admin.findMany({
      select: adminSelect,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(admins);
  } catch (error) {
    console.error("❌ Failed to fetch admins:", error);
    return NextResponse.json(
      { error: "Failed to load team members" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await prisma.admin.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
      select: adminSelect,
    });

    return NextResponse.json(newAdmin, { status: 201 });
  } catch (error) {
    console.error("❌ Failed to add admin:", error);
    return NextResponse.json(
      { error: "Failed to add admin" },
      { status: 500 }
    );
  }
}
