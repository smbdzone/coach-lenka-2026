// lib/booking-slots.ts
// Shared slot-conflict logic for class bookings (PendingAppointment) and
// session bookings (SessionBooking).
//
// - Class bookings store a slot label such as "6AM - 7AM" and are tied to a
//   class only by classTitle (there is no classId column).
// - Session bookings store a clock time such as "06:30" and are not tied to a
//   class; a session is treated as 1 hour long (see app/data/sessions.ts).
// - Lenka coaches both, so a booking blocks another when they are on the same
//   date and their time ranges overlap:
//     * class vs class: only within the same class (same classTitle)
//     * session vs anything: any overlap blocks (same coach, same hour)
// - Bookings whose status is cancelled/canceled are ignored.
import { prisma } from "@/lib/prisma";

const SESSION_MINUTES = 60;
const DAY_MS = 24 * 60 * 60 * 1000;

type Range = { start: number; end: number };

// "6AM", "12PM", "6:30AM" -> minutes since midnight
function parseAmPm(value: string): number | null {
  const m = value.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!m) return null;
  let hours = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") hours += 12;
  return hours * 60 + Number(m[2] || 0);
}

// "06:30" -> minutes since midnight
function parseClock(value: string): number | null {
  const m = value.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  return Number(m[1]) * 60 + Number(m[2]);
}

/** Converts a stored time ("6AM - 7AM" or "06:30") to a minute range, or null if unparseable. */
export function toTimeRange(time: string | null | undefined): Range | null {
  if (!time) return null;
  if (time.includes("-")) {
    const [a, b] = time.split("-");
    const start = parseAmPm(a);
    const end = parseAmPm(b);
    if (start === null || end === null || end <= start) return null;
    return { start, end };
  }
  const start = parseClock(time) ?? parseAmPm(time);
  if (start === null) return null;
  return { start, end: start + SESSION_MINUTES };
}

function timesOverlap(a: string, b: string): boolean {
  const ra = toTimeRange(a);
  const rb = toTimeRange(b);
  // Fall back to exact match when a value can't be parsed.
  if (!ra || !rb) return a.trim().toLowerCase() === b.trim().toLowerCase();
  return ra.start < rb.end && rb.start < ra.end;
}

function isCancelled(status: string | null | undefined): boolean {
  const s = (status || "").toLowerCase();
  return s === "cancelled" || s === "canceled";
}

/** UTC day window for a "YYYY-MM-DD" (or ISO) date, matching how bookings are stored. */
export function dayWindow(date: string | Date): { gte: Date; lt: Date } | null {
  const d = new Date(date);
  if (isNaN(d.getTime())) return null;
  const start = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
  );
  return { gte: start, lt: new Date(start.getTime() + DAY_MS) };
}

type DayBookings = {
  classBookings: { classTitle: string; time: string }[];
  sessionBookings: { time: string }[];
};

/** Loads the non-cancelled, timed bookings on a given day. */
export async function getBookingsForDay(
  date: string | Date
): Promise<DayBookings | null> {
  const window = dayWindow(date);
  if (!window) return null;

  const [classRows, sessionRows] = await Promise.all([
    prisma.pendingAppointment.findMany({
      where: { startDate: window, time: { not: null } },
      select: { classTitle: true, time: true, status: true },
    }),
    prisma.sessionBooking.findMany({
      where: { startDate: window },
      select: { time: true, status: true },
    }),
  ]);

  return {
    classBookings: classRows
      .filter((r) => r.time && !isCancelled(r.status))
      .map((r) => ({ classTitle: r.classTitle, time: r.time as string })),
    sessionBookings: sessionRows
      .filter((r) => !isCancelled(r.status))
      .map((r) => ({ time: r.time })),
  };
}

/**
 * Returns true if `time` is already taken on that day.
 * Pass classTitle for a class booking; omit it for a session booking.
 */
export function isSlotTaken(
  day: DayBookings,
  time: string,
  classTitle?: string
): boolean {
  const sameClass = (title: string) =>
    title.trim().toLowerCase() === (classTitle || "").trim().toLowerCase();

  const classConflict = day.classBookings.some(
    (b) =>
      (classTitle === undefined || sameClass(b.classTitle)) &&
      timesOverlap(b.time, time)
  );
  const sessionConflict = day.sessionBookings.some((b) =>
    timesOverlap(b.time, time)
  );
  return classConflict || sessionConflict;
}

export const SLOT_TAKEN_MESSAGE =
  "This time slot is already booked. Please choose another.";
