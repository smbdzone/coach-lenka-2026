"use client";

import React, { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import Button from "../shared/common/Button";
import Table from "../shared/common/Table";
import { useCustomers } from "@/app/hooks/useCustomers";
import EmailModal from "../shared/common/EmailModal";
import { paginate } from "@/app/utils/pagination";

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];

type ClientProps = {
  search: string;
};

export interface Client {
  id: number;
  name: string;
  email: string;
  joined: string;
}

type CustomerRecord = {
  id: number;
  fullName: string;
  lastName: string;
  email: string;
  createdAt: string;
};

// One row per customer (from /api/customers)
const ClientsTable = ({ search }: ClientProps) => {
  const { data: customers, isLoading, isError } = useCustomers();

  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [selectedClients, setSelectedClients] = useState<number[]>([]);

  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [emailRecipients, setEmailRecipients] = useState<string[]>([]);

  const clientList: Client[] = useMemo(
    () =>
      ((customers as CustomerRecord[] | undefined) || []).map((c) => ({
        id: c.id,
        name: `${c.fullName} ${c.lastName}`.trim(),
        email: c.email,
        joined: c.createdAt
          ? new Date(c.createdAt).toLocaleDateString()
          : "-",
      })),
    [customers]
  );

  // ✅ Reset pagination when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  // ✅ Filter by search text (name or email)
  const filteredClients = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return clientList;
    return clientList.filter(
      (client) =>
        client.name.toLowerCase().includes(q) ||
        client.email.toLowerCase().includes(q)
    );
  }, [clientList, search]);

  // Pagination logic (clamped)
  const pager = paginate(filteredClients.length, page, rowsPerPage);
  const paginatedClients = filteredClients.slice(pager.start, pager.end);

  // ✅ Handle loading/error UI (without breaking existing UI flow)
  if (isLoading)
    return (
      <div className="text-white text-center p-10">Loading Clients...</div>
    );
  if (isError)
    return (
      <div className="text-red-400 text-center p-10">
        Failed to load clients ❌
      </div>
    );

  const handleSendEmail = () => {
    if (selectedClients.length === 0) {
      alert("Please select at least one client to email.");
      return;
    }

    const selected = clientList.filter((client) =>
      selectedClients.includes(client.id)
    );

    // Personalize for one client or group
    const subject =
      selected.length === 1
        ? `Message for ${selected[0].name}`
        : `Message to ${selected.length} Clients`;

    const body = selected.length === 1 ? `Hi ${selected[0].name},\n\n` : "Hi,\n\n";

    setEmailSubject(subject);
    setEmailBody(body);
    setEmailRecipients(selected.map((c) => c.email));
    setShowEmailModal(true);
  };

  const sendEmailNow = async (subject: string, body: string) => {
    const toastId = toast.loading("Sending email...");
    try {
      const res = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipients: emailRecipients,
          subject,
          body,
        }),
      });

      if (res.ok) {
        toast.success("Email sent successfully ✅", { id: toastId });
        setShowEmailModal(false);
      } else {
        const data = await res.json().catch(() => ({}));
        toast.error(`Failed to send email: ${data.error || "Unknown error"}`, {
          id: toastId,
        });
      }
    } catch (error) {
      console.error("Email send error:", error);
      toast.error("Something went wrong while sending email ❌", {
        id: toastId,
      });
    }
  };

  return (
    <div className="bg-[#272727] text-white">
      <div className="border border-white/20 rounded-lg">
        <div className="flex justify-between items-center p-4 mb-4">
          <h2 className="text-lg font-semibold">All Clients</h2>
          <div className="flex gap-4">
            <Button
              type="button"
              onClick={handleSendEmail}
              className="bg-[#1e1e1e] px-3 py-2 flex items-center gap-2 rounded-full hover:bg-[#2a2a2a] text-sm"
            >
              Send Email
              <Image
                src={"/images/icons/send.png"}
                width={16}
                height={16}
                className="w-4 h-4"
                alt="Send Icon"
              />
            </Button>

            <div className="flex items-center gap-2">{pager.label}</div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table
            columns={[
              {
                key: "id",
                label: "ID",
                render: (_, row) => (
                  <div className="flex items-center gap-2">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedClients.includes(row.id)}
                        className="peer appearance-none w-4 h-4 border border-white/30 bg-transparent rounded checked:bg-[rgba(241,92,54,0.2)] checked:border-[rgba(241,92,54,1)]"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedClients((prev) => [...prev, row.id]);
                          } else {
                            setSelectedClients((prev) =>
                              prev.filter((id) => id !== row.id)
                            );
                          }
                        }}
                      />
                      <svg
                        className="absolute w-3 h-3 text-white hidden peer-checked:block left-[2px] top-[3px]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </label>
                    #{row.id}
                  </div>
                ),
              },
              {
                key: "name",
                label: "Name",
                render: (_, row) => (
                  <div className="flex items-center gap-2">{row.name}</div>
                ),
              },
              { key: "email", label: "Email" },
              { key: "joined", label: "Joined" },
            ]}
            data={paginatedClients}
            selectedClients={selectedClients}
            setSelectedClients={setSelectedClients}
          />
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 p-4 text-sm">
        <div>{pager.label}</div>
        <div className="flex gap-2 items-center">
          <label htmlFor="rows" className="mr-2">
            Rows per page:
          </label>
          <select
            id="rows"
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

      {showEmailModal && (
        <EmailModal
          show={showEmailModal}
          onClose={() => setShowEmailModal(false)}
          onSend={sendEmailNow}
          defaultSubject={emailSubject}
          defaultBody={emailBody}
        />
      )}
    </div>
  );
};

export default ClientsTable;
