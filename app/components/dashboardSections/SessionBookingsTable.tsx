"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Button from "../shared/common/Button";
import Table from "../shared/common/Table";
import { paginate } from "@/app/utils/pagination";

type SessionBooking = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  sessions: string;
  startDate: string;
  time: string;
  location: string;
  price: string;
  message: string | null;
  createdAt: string;
};

async function fetchSessionBookings(): Promise<SessionBooking[]> {
  const res = await fetch("/api/appointments/sessions", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch session bookings");
  return res.json();
}

const formatDate = (value?: string) =>
  value ? new Date(value).toLocaleDateString() : "-";

// Read-only list of session bookings (newest first)
const SessionBookingsTable = ({ search = "" }: { search?: string }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["session-bookings"],
    queryFn: fetchSessionBookings,
    refetchOnWindowFocus: false,
  });

  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);
  const rowsPerPage = 10;

  useEffect(() => setPage(1), [search]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (data || [])
      .filter(
        (b) =>
          !q ||
          b.name.toLowerCase().includes(q) ||
          (b.email || "").toLowerCase().includes(q)
      )
      .map((b) => ({
        ...b,
        phone: b.phone || "-",
        date: formatDate(b.startDate),
        bookedOn: formatDate(b.createdAt),
      }));
  }, [data, search]);

  const pager = paginate(rows.length, page, rowsPerPage);

  return (
    <div className="border border-white/20 rounded-lg">
      <div className="flex justify-between items-center p-4 mb-4">
        <h2 className="text-lg font-semibold">Session Bookings</h2>
        <div className="text-sm">{pager.label}</div>
      </div>

      {isLoading ? (
        <p className="text-gray-400 px-4 pb-4">Loading...</p>
      ) : isError ? (
        <p className="text-red-400 px-4 pb-4">Failed to load session bookings</p>
      ) : (
        <div className="overflow-x-auto custom-scrollbar">
          <Table
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Name" },
              { key: "email", label: "Email" },
              { key: "phone", label: "Phone" },
              { key: "sessions", label: "Package" },
              { key: "date", label: "Start Date" },
              { key: "time", label: "Time" },
              { key: "location", label: "Location" },
              { key: "price", label: "Price" },
              { key: "bookedOn", label: "Booked On" },
            ]}
            data={rows.slice(pager.start, pager.end)}
            selectedClients={selected}
            setSelectedClients={setSelected}
          />
        </div>
      )}

      <div className="flex justify-end items-center gap-2 p-4 text-sm">
        <Button
          onClick={() => setPage(Math.max(pager.page - 1, 1))}
          disabled={!pager.hasPrev}
          className="px-2 py-1 rounded bg-[#1e1e1e] hover:bg-[#2a2a2a] disabled:opacity-50"
          type="button"
        >
          ←
        </Button>
        <Button
          onClick={() => setPage(Math.min(pager.page + 1, pager.totalPages))}
          disabled={!pager.hasNext}
          className="px-2 py-1 rounded bg-[#1e1e1e] hover:bg-[#2a2a2a] disabled:opacity-50"
          type="button"
        >
          →
        </Button>
      </div>
    </div>
  );
};

export default SessionBookingsTable;
