"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCustomers, createCustomer } from "@/app/services/customerService";

export function useCustomers() {
  return useQuery({
    queryKey: ["customers"],
    queryFn: getCustomers,
    // Always fresh: new sign-ups should appear as soon as the Clients page is
    // opened or focused (was cached for 5 minutes)
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

// ✅ Mutation hook for creating a new customer
export function useCreateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => {
      // invalidate cache → refetch customers automatically
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
  });
}

// ✅ Optional: delete mutation (for later use)
export function useDeleteCustomers() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: number[]) => {
      // later you can replace with API DELETE call
      return ids;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
  });
}
