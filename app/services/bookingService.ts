// app/services/bookingService.ts

export type BookingRequest = {
  name: string;
  email: string;
  phone?: string;
  message?: string;

  // Common
  sessions: string;
  classTitle: string;
  startDate?: string;
  price: string;

  // For class bookings
  time?: string;
  day?: string;

  // For session bookings
  location?: "online" | "dubai";
};


export async function createBooking(data: BookingRequest & { bookingType: "class" | "session" }) {
  const endpoint =
    data.bookingType === "session"
      ? "/api/appointments/sessions"
      : "/api/appointments/pending";

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || "Something went wrong ❌");
  }

  return res.json();
}

// 📌 Get all pending appointments
export async function getPendingAppointments() {
  const res = await fetch("/api/appointments/pending", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || "Failed to fetch appointments ❌");
  }

  return res.json();
}
