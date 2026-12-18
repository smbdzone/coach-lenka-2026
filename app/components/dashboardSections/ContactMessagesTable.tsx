"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { X } from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";
import Button from "../shared/common/Button";
import Table from "../shared/common/Table";
import { paginate } from "@/app/utils/pagination";

type ContactMessage = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  subject: string;
  package: string | null;
  time: string | null;
  day: string | null;
  message: string | null;
  createdAt: string;
};

const QUERY_KEY = ["contact-messages"];
const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];
const PREVIEW_LENGTH = 60;

async function fetchContactMessages(): Promise<ContactMessage[]> {
  const res = await fetch("/api/contact-messages", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load contact messages");
  return res.json();
}

// Contact form package values are session counts ("1", "8", ...)
const formatPackage = (pkg: string | null) =>
  pkg ? `${pkg} ${pkg === "1" ? "Session" : "Sessions"}` : "-";

// Messages from the public /contact form
const ContactMessagesTable = ({ search = "" }: { search?: string }) => {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchContactMessages,
    staleTime: 0,
    refetchOnWindowFocus: true,
  });

  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState<number[]>([]);
  const [viewing, setViewing] = useState<ContactMessage | null>(null);

  useEffect(() => setPage(1), [search]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (data || [])
      .filter(
        (m) =>
          !q ||
          `${m.firstName} ${m.lastName}`.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q)
      )
      .map((m) => ({
        ...m,
        date: new Date(m.createdAt).toLocaleDateString(),
        name: `${m.firstName} ${m.lastName}`.trim(),
        phoneDisplay: m.phone || "-",
        packageDisplay: formatPackage(m.package),
      }));
  }, [data, search]);

  const pager = paginate(rows.length, page, rowsPerPage);

  const handleDelete = async (msg: ContactMessage) => {
    if (
      !confirm(
        `Delete the message from ${msg.firstName} ${msg.lastName}? This can't be undone.`
      )
    )
      return;
    try {
      const res = await fetch(`/api/contact-messages/${msg.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to delete message");
      }
      toast.success("Message deleted");
      if (viewing?.id === msg.id) setViewing(null);
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete message");
    }
  };

  if (isLoading)
    return (
      <div className="text-center py-10 text-gray-400">Loading messages...</div>
    );
  if (isError)
    return (
      <div className="text-center py-10 text-red-400">
        Failed to load contact messages
      </div>
    );

  return (
    <div className="bg-[#272727] text-white border border-white/20 rounded-lg">
      <div className="flex justify-between items-center p-4 mb-4">
        <h2 className="text-lg font-semibold">Contact Inputs</h2>
        <div className="text-sm">{pager.label}</div>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <Table
          columns={[
            { key: "date", label: "Date" },
            { key: "name", label: "Name" },
            { key: "email", label: "Email" },
            { key: "phoneDisplay", label: "Phone" },
            { key: "packageDisplay", label: "Package" },
            {
              key: "message",
              label: "Message",
              render: (_: unknown, row: ContactMessage) => {
                const text = row.message || "";
                if (!text) return <span className="text-gray-500">-</span>;
                const long = text.length > PREVIEW_LENGTH;
                return (
                  <span className="whitespace-nowrap">
                    {long ? `${text.slice(0, PREVIEW_LENGTH)}…` : text}{" "}
                    {long && (
                      <button
                        type="button"
                        onClick={() => setViewing(row)}
                        className="text-[rgba(241,92,54,1)] hover:underline text-xs cursor-pointer"
                      >
                        Read
                      </button>
                    )}
                  </span>
                );
              },
            },
            {
              key: "actions",
              label: "Actions",
              render: (_: unknown, row: ContactMessage) => (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setViewing(row)}
                    className="text-xs text-gray-300 hover:text-white cursor-pointer"
                  >
                    View
                  </button>
                  <button
                    type="button"
                    aria-label="Delete message"
                    onClick={() => handleDelete(row)}
                    className="cursor-pointer"
                  >
                    <Image
                      src="/images/icons/deleteBasket.png"
                      alt="Delete"
                      width={16}
                      height={16}
                    />
                  </button>
                </div>
              ),
            },
          ]}
          data={rows.slice(pager.start, pager.end)}
          selectedClients={selected}
          setSelectedClients={setSelected}
        />
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 p-4 text-sm">
        <div>{pager.label}</div>
        <div className="flex gap-2 items-center">
          <label htmlFor="contact-rows" className="mr-2">
            Rows per page:
          </label>
          <select
            id="contact-rows"
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setPage(1);
            }}
            className="bg-[#1e1e1e] text-white rounded px-2 py-1"
          >
            {ROWS_PER_PAGE_OPTIONS.map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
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

      {/* Full message */}
      {viewing && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setViewing(null)}
        >
          <div
            className="bg-[#191919] border border-white/20 rounded-xl p-6 w-full max-w-lg max-h-[85vh] overflow-y-auto custom-scrollbar relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setViewing(null)}
              className="absolute top-3 right-3 bg-[rgba(241,92,54,1)] hover:bg-[rgba(241,92,54,0.8)] text-white rounded-full p-1.5 cursor-pointer"
              aria-label="Close"
            >
              <X size={16} />
            </button>
            <h3 className="text-lg font-semibold mb-4 pr-8">{viewing.subject}</h3>
            <dl className="text-sm space-y-1.5 mb-4">
              {[
                ["From", `${viewing.firstName} ${viewing.lastName}`],
                ["Email", viewing.email],
                ["Phone", viewing.phone || "-"],
                ["Package", formatPackage(viewing.package)],
                ["Preferred time", viewing.time || "-"],
                ["Preferred day", viewing.day || "-"],
                ["Received", new Date(viewing.createdAt).toLocaleString()],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-2">
                  <dt className="text-gray-400 min-w-[110px]">{label}:</dt>
                  <dd className="break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm whitespace-pre-wrap break-words border-t border-white/10 pt-3">
              {viewing.message || "(no message)"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactMessagesTable;
