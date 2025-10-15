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
    throw new Error("Failed to save customer data");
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