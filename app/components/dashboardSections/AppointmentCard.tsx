import React, { useState } from "react";
import Button from "../shared/common/Button";
import Image from "next/image";
import { appointments } from "@/app/data/appointment";
// import { Table } from "lucide-react";
import Table from "../shared/common/Table";
import { Check, Eye, X } from "lucide-react";

export interface Appointment {
  id: number;
  name: string;
  email: string;
  sessions: number;

  status:
    | "Active"
    | "In Progress"
    | "Completed"
    | "Delayed"
    | "pending"
    | "Finished";
  image: string;
  date: string;
  time: string;
}

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];

type AppointmentCardProps = {
  selectedAppointmentType: {
    name: string;
    id?: number;
  };
};

const AppointmentCard = ({ selectedAppointmentType }: AppointmentCardProps) => {
  const [appointmentList, setAppointmentList] =
    useState<Appointment[]>(appointments);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [selectedClients, setSelectedClients] = useState<number[]>([]);

  const totalPages = Math.ceil(appointmentList.length / rowsPerPage);
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;

  const filteredAppointments = appointmentList.filter((appointment) => {
    if (selectedAppointmentType.name === "All Appointments") {
      return true; // Show all appointments
    }
    return (
      appointment.status.toLowerCase() ===
      selectedAppointmentType.name.toLowerCase()
    );
  });

  const paginatedClients = filteredAppointments.slice(start, end);

  const [visibleActionRow, setVisibleActionRow] = useState<number | null>(null);

  return (
    <div>
      <div className="border border-white/20 rounded-lg">
        <div className="flex justify-between items-center p-4 mb-4">
          <h2 className="text-lg font-semibold">List</h2>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              {start + 1} - {Math.min(end, appointmentList.length)}{" "}
              <span className="text-white/20">of {appointmentList.length}</span>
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
                              prev.filter((id) => id !== row.id),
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
                  <div className="flex items-center gap-2">
                    <Image
                      src={row.image}
                      alt={row.name}
                      width={24}
                      height={24}
                      className="rounded-full object-cover"
                    />
                    {row.name}
                  </div>
                ),
              },
              { key: "email", label: "Email" },
              { key: "sessions", label: "Sessions" },
              { key: "date", label: "Date" }, // 🆕 added
              { key: "time", label: "Time" }, // 🆕 added
              {
                key: "status",
                label: "Status",
                render: (value) => (
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      value === "Active" || value === "Completed"
                        ? "bg-[rgba(5,193,104,0.2)] text-[rgba(5,193,104,1)]"
                        : value === "Delayed"
                        ? "bg-[rgba(255,0,0,0.2)] text-[rgba(255,0,0,0.5)]"
                        : value === "In Progress"
                        ? "bg-[rgba(0,156,212,0.5)] text-[rgba(0,156,212,1)]"
                        : "bg-gray-700 text-gray-400"
                    }`}
                  >
                    {value}
                  </span>
                ),
              },
              {
                key: "actions",
                label: "Actions",
                render: (_, row) => (
                  <div className="flex items-center justify-center gap-2">
                    {visibleActionRow === row.id ? (
                      <>
                        {/* ✅ Tick Button */}
                        <div
                          className="p-1 px-2 rounded-full border cursor-pointer"
                          style={{
                            backgroundColor: "rgba(5, 193, 104, 0.2)",
                            borderColor: "rgba(5, 193, 104, 0.5)",
                          }}
                          onClick={() => {
                            console.log("Accepted:", row.id);
                            setVisibleActionRow(null);
                          }}
                        >
                          <Check
                            size={16}
                            style={{ color: "rgba(5, 193, 104, 1)" }}
                          />
                        </div>

                        {/* ❌ Remove Button */}
                        <div
                          className="p-1 rounded-full px-2 border cursor-pointer"
                          style={{
                            backgroundColor: "rgba(255, 0, 0, 0.2)",
                            borderColor: "rgba(255, 0, 0, 0.5)",
                          }}
                          onClick={() => {
                            console.log("Rejected:", row.id);
                            setVisibleActionRow(null);
                          }}
                        >
                          <X
                            size={16}
                            style={{ color: "rgba(255, 0, 0, 1)" }}
                          />
                        </div>
                      </>
                    ) : (
                      <Eye
                        className="text-gray-400 hover:text-gray-300 cursor-pointer"
                        onClick={() => setVisibleActionRow(row.id)}
                      />
                    )}
                  </div>
                ),
              },
            ]}
            data={paginatedClients}
            selectedClients={selectedClients}
            setSelectedClients={setSelectedClients}
          />
        </div>
      </div>
      <div className="flex justify-between items-center mt-4 p-4 text-sm">
        <div>
          {start + 1} - {Math.min(end, appointmentList.length)} of{" "}
          {appointmentList.length}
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
    </div>
  );
};

export default AppointmentCard;
