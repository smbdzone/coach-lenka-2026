export interface AdminMember {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export async function fetchAdmins(): Promise<AdminMember[]> {
  const res = await fetch("/api/admins", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch team members");
  return res.json();
}

export async function deleteAdmin(id: string): Promise<void> {
  const res = await fetch(`/api/admins/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    // Surface the API's message, e.g. "You cannot delete your own account."
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to delete admin");
  }
}
