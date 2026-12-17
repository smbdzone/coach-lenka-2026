export interface DashboardStats {
  totalCustomers: number;
  totalBookings: number;
  upcomingBookings: number;
  activeClasses: number;
  bookingsByStatus: { status: string; count: number }[];
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const res = await fetch("/api/dashboard", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch dashboard stats");
  return res.json();
}
