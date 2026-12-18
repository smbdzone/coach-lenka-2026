// services/classService.ts
export interface ClassType {
  id: number;
  title: string;
  description: string;
  bannerUrl: string;
  imageUrl: string;
  createdAt: string;
  timeSlots: string[];
  status: "Active" | "Draft";
}

// Fetch all classes
export async function fetchAllClasses(): Promise<ClassType[]> {
  try {
    const res = await fetch("/api/classes", {
      method: "GET",
      cache: "no-store", // always fetch fresh classes, never a cached copy
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "Failed to fetch classes");
    }

    const data = await res.json();

    if (!Array.isArray(data)) {
      throw new Error("Unexpected response format");
    }

    return data;
  } catch (error) {
    console.error("❌ fetchAllClasses Error:", error);
    throw error;
  }
}

export async function updateClassStatus(id: number, status: string) {
  try {
    const res = await fetch(`/api/classes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "Failed to update class status");
    }

    return await res.json();
  } catch (error) {
    console.error("❌ updateClassStatus Error:", error);
    throw error;
  }
}

export async function deleteClass(id: number) {
  try {
    const res = await fetch(`/api/classes/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete class");
    return true;
  } catch (error) {
    console.error("❌ deleteClass Error:", error);
    throw error;
  }
}

export async function fetchClassById(id: number): Promise<ClassType> {
  try {
    const res = await fetch(`/api/classes/${id}`, {
      method: "GET",
      cache: "no-store",
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "Failed to fetch class details");
    }

    return await res.json();
  } catch (error) {
    console.error("❌ fetchClassById Error:", error);
    throw error;
  }
}
