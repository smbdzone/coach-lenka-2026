"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Button from "../shared/common/Button";
import Table from "../shared/common/Table";
import { useCustomers } from "@/app/hooks/useCustomers";
import EmailModal from "../shared/common/EmailModal";
import { toast } from "react-hot-toast";
import { paginate } from "@/app/utils/pagination";
type Props = { search: string };

const EmailContactsTable = ({ search }: Props) => {
  const { data: contacts = [], isLoading } = useCustomers();
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [selected, setSelected] = useState<number[]>([]);

  // ✅ Email modal state
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [emailRecipients, setEmailRecipients] = useState<string[]>([]);

  useEffect(() => setPage(1), [search]);

  const filtered = contacts.filter((c: any) =>
    c.fullName?.toLowerCase().includes(search.toLowerCase())
  );

  const pager = paginate(filtered.length, page, rowsPerPage);
  const paginated = filtered.slice(pager.start, pager.end);

  // ✅ Open editable email modal
  const handleSendEmail = () => {
    if (selected.length === 0) {
      alert("Please select at least one contact to send an email.");
      return;
    }

    const selectedContacts = contacts.filter((c: any) =>
      selected.includes(c.id)
    );

    const recipients = selectedContacts
      .map((c: any) => c.email)
      .filter(Boolean);
    if (recipients.length === 0) {
      alert("Selected contacts don't have valid emails.");
      return;
    }

    // Personalized subject and message
    const subject =
      selectedContacts.length === 1
        ? `Message for ${selectedContacts[0].fullName}`
        : `Message to ${selectedContacts.length} contacts`;

    // Group emails go out as BCC, so don't list everyone's names
    const body =
      selectedContacts.length === 1
        ? `Hi ${selectedContacts[0].fullName},\n\n`
        : "Hi,\n\n";

    setEmailRecipients(recipients);
    setEmailSubject(subject);
    setEmailBody(body);
    setShowEmailModal(true);
  };

  // ✅ Send email via backend API
  const sendEmailNow = async (subject: string, body: string) => {
    const toastId = toast.loading("Sending email...");

    try {
      const res = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipients: emailRecipients, subject, body }),
      });

      if (res.ok) {
        toast.success("Email sent successfully ✅", { id: toastId });
        setShowEmailModal(false);
      } else {
        const data = await res.json();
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

  if (isLoading)
    return (
      <div className="text-center py-10 text-gray-400">Loading contacts...</div>
    );

  return (
    <div className="bg-[#272727] text-white border border-white/20 rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center p-4 mb-4">
        <h2 className="text-lg font-semibold">Email Contacts</h2>
        <div className="flex gap-4">
          {/* ✅ Send Email Button */}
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
              alt="Send Icon"
            />
          </Button>

          {/* Pagination info */}
          <div className="flex items-center gap-2">{pager.label}</div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table
          columns={[
            {
              key: "fullName",
              label: "Name",
              render: (_: any, row: any) => (
                <div className="flex items-center gap-3">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selected.includes(row.id)}
                      className="peer appearance-none w-4 h-4 border border-white/30 bg-transparent rounded checked:bg-[rgba(241,92,54,0.2)] checked:border-[rgba(241,92,54,1)]"
                      onChange={(e) => {
                        if (e.target.checked)
                          setSelected((prev) => [...prev, row.id]);
                        else
                          setSelected((prev) =>
                            prev.filter((id) => id !== row.id)
                          );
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
                  {row.fullName} {row.lastName}
                </div>
              ),
            },
            { key: "email", label: "Email" },
            { key: "interest", label: "Interests" },
            { key: "bodyType", label: "Body Type" },
            { key: "workoutType", label: "Workout Type" },
          ]}
          data={paginated}
          selectedClients={selected}
          setSelectedClients={setSelected}
        />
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
            {[10, 25, 50].map((num) => (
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

      {/* ✅ Email Modal */}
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

export default EmailContactsTable;
