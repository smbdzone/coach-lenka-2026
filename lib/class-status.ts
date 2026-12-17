// lib/class-status.ts
// Class.status is a free-text column (DB default "active"). Treat it
// case-insensitively: write "Active"/"Draft", read any case as "Active"/"Draft".

export type ClassStatus = "Active" | "Draft";

/** "active", "ACTIVE", "Active" -> "Active"; "draft" -> "Draft"; anything else -> null. */
export function normalizeClassStatus(value: unknown): ClassStatus | null {
  if (typeof value !== "string") return null;
  const v = value.trim().toLowerCase();
  if (v === "active") return "Active";
  if (v === "draft") return "Draft";
  return null;
}

/** Maps a stored value to its display form; unknown values are treated as Draft. */
export function readClassStatus(value: unknown): ClassStatus {
  return normalizeClassStatus(value) ?? "Draft";
}

export function withDisplayStatus<T extends { status: string }>(cls: T): T {
  return { ...cls, status: readClassStatus(cls.status) };
}
