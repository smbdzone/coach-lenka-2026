// app/utils/date.ts

/** Today's date in the visitor's local time as "YYYY-MM-DD" (the format <input type="date"> uses). */
export function todayInputValue(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** True for a "YYYY-MM-DD" value earlier than today (string compare works for this format). */
export function isPastDate(value: string): boolean {
  return Boolean(value) && value < todayInputValue();
}
