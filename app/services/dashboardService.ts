export interface DashboardStats {
  totalClients: number;
  pendingAppointments: number;
  totalClasses: number;
  totalServices: number;
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const res = await fetch("/api/dashboard", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch dashboard stats");
  return res.json();
}
