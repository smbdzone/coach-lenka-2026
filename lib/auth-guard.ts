import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

/**
 * Call at the top of every admin-only API handler.
 * Returns a 401 response when there is no session, or null when the caller is a logged-in admin.
 */
export async function requireAdmin(): Promise<NextResponse | null> {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  return null;
}

/** True when the current request carries a logged-in admin session (for endpoints shared with the public site). */
export async function isAdminRequest(): Promise<boolean> {
  const session = await getServerSession(authOptions);
  return Boolean(session?.user?.email);
}
