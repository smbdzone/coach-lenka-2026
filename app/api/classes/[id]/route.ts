import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, isAdminRequest } from "@/lib/auth-guard";
import {
  normalizeClassStatus,
  readClassStatus,
  withDisplayStatus,
} from "@/lib/class-status";

// ✅ GET: Get class by ID
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params; // ✅ await params
    const classId = Number(id);

    if (isNaN(classId)) {
      return NextResponse.json({ error: "Invalid class ID" }, { status: 400 });
    }

    const cls = await prisma.class.findUnique({
      where: { id: classId },
    });

    // Draft classes are only visible to a logged-in admin
    if (
      !cls ||
      (readClassStatus(cls.status) !== "Active" && !(await isAdminRequest()))
    ) {
      return NextResponse.json({ error: "Class not found" }, { status: 404 });
    }

    return NextResponse.json(withDisplayStatus(cls), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("❌ Failed to fetch class by ID:", error);
    return NextResponse.json(
      { error: "Failed to fetch class details" },
      { status: 500 }
    );
  }
}

// ✅ PATCH: Update class status
export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params; // ✅ await params
    const classId = Number(id);
    const body = await request.json();
    const status = normalizeClassStatus(body.status);

    if (!status) {
      return NextResponse.json(
        { error: "Invalid or missing status" },
        { status: 400 }
      );
    }

    const updatedClass = await prisma.class.update({
      where: { id: classId },
      data: { status },
    });

    return NextResponse.json(withDisplayStatus(updatedClass), { status: 200 });
  } catch (error) {
    console.error("❌ Failed to update class:", error);
    return NextResponse.json(
      { error: "Failed to update class" },
      { status: 500 }
    );
  }
}

// ✅ DELETE: Delete class
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params; // ✅ await params
    const classId = Number(id);

    await prisma.class.delete({
      where: { id: classId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ Failed to delete class:", error);
    return NextResponse.json(
      { error: "Failed to delete class" },
      { status: 500 }
    );
  }
}
