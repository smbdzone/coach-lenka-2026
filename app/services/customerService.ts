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
