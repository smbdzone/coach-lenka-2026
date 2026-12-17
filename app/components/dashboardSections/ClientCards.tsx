"use client";

import React, { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import { ChevronUp, Delete } from "lucide-react";
import Button from "../shared/common/Button";
import DeletePopUp from "../shared/common/DeletePopUp";
import Table from "../shared/common/Table";
import { useAppointments } from "@/app/hooks/useAppointments";
import EmailModal from "../shared/common/EmailModal";

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];

type ClientProps = {
  search: string;
};

export interface Client {
  id: number;
  name: string;
  email: string;
  sessions: number;
  classes: number;
  status: "Active" | "Finished";
  image: string;
}

const ClientsTable = ({ search }: ClientProps) => {
  // ✅ use Tanstack Query hook
  const { data: appointments, isLoading, isError } = useAppointments();

  // Local states
  const [clientList, setClientList] = useState<Client[]>([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [selectedClients, setSelectedClients] = useState<number[]>([]);
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [isDeleteYes, setIsDeleteYes] = useState<boolean>(false);

  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [emailRecipients, setEmailRecipients] = useState<string[]>([]);

  // ✅ Transform real appointment data into the Client type
  useEffect(() => {
    if (appointments) {
      const formatted = appointments.map((a: any) => ({
        id: a.id,
        name: a.name,
        email: a.email,
        sessions: a.sessions,
        classes: a.classTitle, // showing class name
        status: "Active", // default — you can add status logic later
        image: "/images/avatars/default-user.png", // placeholder image
      }));
      setClientList(formatted);
    }
  }, [appointments]);

  // ✅ Reset pagination when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  // ✅ Filter by search text
  const filteredClients = useMemo(() => {
    return clientList.filter((client) =>
      client.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [clientList, search]);

  // Pagination logic
  const totalPages = Math.ceil(filteredClients.length / rowsPerPage);
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedClients = filteredClients.slice(start, end);

  // Delete handler
  const handleDeleteClients = () => {
    if (selectedClients.length === 0) {
      alert("Please select at least one client to delete.");
      return;
    }
    setShowPopup(true);
  };

  useEffect(() => {
    if (isDeleteYes) {
      setClientList((prev) =>
        prev.filter((client) => !selectedClients.includes(client.id))
      );
      setSelectedClients([]);
      setIsDeleteYes(false);
    }
  }, [isDeleteYes, selectedClients]);

  // ✅ Handle loading/error UI (without breaking existing UI flow)
  if (isLoading)
    return (
      <div className="text-white text-center p-10">Loading Clients...</div>
    );
  if (isError)
    return (
      <div className="text-red-400 text-center p-10">
        Failed to load appointments ❌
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

    const body =
      selected.length === 1
        ? `Hi ${selected[0].name},\n\n`
        : selected.map((c) => `Hi ${c.name},`).join("\n") + "\n\n";

    setEmailSubject(subject);
    setEmailBody(body);
    setEmailRecipients(selected.map((c) => c.email));
    setShowEmailModal(true);
  };

  const sendEmailNow = async (subject: string, body: string) => {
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
        alert("Email sent successfully ✅");
        setShowEmailModal(false);
      } else {
        const data = await res.json();
        alert(`Failed to send email ❌: ${data.error || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Email send error:", error);
      alert("Something went wrong while sending email ❌");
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

            <Button
              className="border-x px-3 border-white/20"
              onClick={handleDeleteClients}
            >
              <Image
                src={"/images/icons/delete.png"}
                width={20}
                height={20}
                className="w-5 h-5"
                alt="Delete Icon"
              />
            </Button>

            <div className="flex items-center gap-2">
              {start + 1} - {Math.min(end, filteredClients.length)}{" "}
              <span className="text-white/20">of {filteredClients.length}</span>
            </div>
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
              { key: "sessions", label: "Sessions" },
              {
                key: "classes",
                label: "Classes",
                render: (value) => <>{value}</>,
              },
              {
                key: "status",
                label: "Status",
                render: (value) => (
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      value === "Active"
                        ? "bg-green-700 text-green-200"
                        : "bg-gray-700 text-gray-400"
                    }`}
                  >
                    {value}
                  </span>
                ),
              },
            ]}
            data={paginatedClients}
            selectedClients={selectedClients}
            setSelectedClients={setSelectedClients}
          />
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 p-4 text-sm">
        <div>
          {start + 1} - {Math.min(end, filteredClients.length)} of{" "}
          {filteredClients.length}
        </div>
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
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-2 py-1 rounded bg-[#1e1e1e] hover:bg-[#2a2a2a] disabled:opacity-50"
            type="button"
          >
            ←
          </Button>
          <Button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-2 py-1 rounded bg-[#1e1e1e] hover:bg-[#2a2a2a] disabled:opacity-50"
            type="button"
          >
            →
          </Button>
        </div>
      </div>

      {showPopup && (
        <DeletePopUp
          showPopup={showPopup}
          setShowPopup={setShowPopup}
          setIsDeleteYes={setIsDeleteYes}
          clientLength={selectedClients.length}
        />
      )}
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
