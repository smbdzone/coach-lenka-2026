// app/services/customerService.ts
export interface CustomerData {
  fullName: string;
  lastName: string;
  email: string;
  interest: string;
  workoutType: string;
  bodyType: string;
}

export async function createCustomer(data: CustomerData) {
  const res = await fetch("/api/customers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    // Show the API's own message (e.g. rate limit or missing fields)
    const data = await res.json().catch(() => ({}));
    throw new Error(
      data.error || "Something went wrong while saving your details. Please try again."
    );
  }

  return res.json();
}

export async function getCustomers() {
  const res = await fetch("/api/customers", {
    cache: "no-store", // Important for fresh data on each request
  });

  if (!res.ok) {
    throw new Error("Failed to fetch customers");
  }

  return res.json();
}