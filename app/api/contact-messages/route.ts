import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";

// Admin only: contact form messages, newest first
export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(messages, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("❌ Failed to fetch contact messages:", error);
    return NextResponse.json(
      { error: "Failed to load contact messages" },
      { status: 500 }
    );
  }
}
