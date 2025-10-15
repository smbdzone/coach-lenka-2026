import { useQuery } from "@tanstack/react-query";
import { getPendingAppointments } from "@/app/services/bookingService";

export function useAppointments() {
  return useQuery({
    queryKey: ["appointments"],
    queryFn: getPendingAppointments,
    staleTime: 1000 * 60 * 5, // cache stays "fresh" for 5 minutes
    refetchOnWindowFocus: false, // disable refetch every time you focus the tab
    refetchInterval: 10000,
  });
}
