import React, { useEffect, useState } from "react";
import Button from "../shared/common/Button";
import Table from "../shared/common/Table";
import { Eye, Clock, XCircle, Flag, X } from "lucide-react";
import DetailCard from "./DetailCard";

export interface AppointmentRow {
  id: number;
  name: string;
  email: string;
  sessions: number;
  status?: "In Progress" | "Delayed" | "pending" | "Finished" | "Deleted";
  image?: string;
  date?: string;
  time?: string;
}

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];

type AppointmentCardProps = {
  selectedAppointmentType: { name: string; id?: number };
  appointments?: Array<any>;
  search?: string;
  onStatusChange?: () => void;
};

const AppointmentCard = ({
  selectedAppointmentType,
  appointments = [],
  search = "",
  onStatusChange,
}: AppointmentCardProps) => {
  const [appointmentList, setAppointmentList] = useState<AppointmentRow[]>([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [selectedClients, setSelectedClients] = useState<number[]>([]);
  const [visibleActionRow, setVisibleActionRow] = useState<number | null>(null);
  const [selectedRow, setSelectedRow] = useState<any | null>(null);

  const totalPages = Math.max(
    1,
    Math.ceil(appointmentList.length / rowsPerPage)
  );
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;

  const mapFromDB = (list: any[] = []) =>
    list.map((p) => ({
      ...p,
      id: p.id,
      name: p.name,
      email: p.email,
      sessions:
        typeof p.sessions === "number" ? p.sessions : Number(p.sessions) || 0,
      status: p.status || "pending",
      image: "/images/icons/user.png",
      date: p.startDate ? new Date(p.startDate).toLocaleDateString() : "-",
      time: p.time || "-",
      deleted: p.deleted ?? false,
      deletedAt: p.deletedAt ?? null,
    }));

  useEffect(() => {
    let dbMapped = mapFromDB(appointments);

    const sel = (
      selectedAppointmentType?.name || "All Appointments"
    ).toLowerCase();
    if (sel === "deleted") {
      dbMapped = dbMapped.filter((a) => a.deleted || a.deletedAt !== null);
    } else if (sel !== "all appointments") {
      dbMapped = dbMapped.filter((a) => (a.status || "").toLowerCase() === sel);
    } else {
      dbMapped = dbMapped.filter((a) => !a.deleted && !a.deletedAt);
    }

    // 🔎 search filter
    const q = search.trim().toLowerCase();
    if (q) {
      dbMapped = dbMapped.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.email || "").toLowerCase().includes(q)
      );
    }

    setAppointmentList(dbMapped);
    setPage(1);
  }, [appointments, selectedAppointmentType, search]);

  const filteredAppointments = appointmentList;
  const paginatedClients = filteredAppointments.slice(start, end);

  return (
    <div>
      <div className="border border-white/20 rounded-lg">
        <div className="flex justify-between items-center p-4 mb-4">
          <h2 className="text-lg font-semibold">List</h2>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              {filteredAppointments.length === 0 ? (
                <span className="text-sm text-gray-400">No appointments</span>
              ) : (
                <>
                  {start + 1} - {Math.min(end, filteredAppointments.length)}{" "}
                  <span className="text-white/20">
                    of {filteredAppointments.length}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto overflow-y-auto custom-scrollbar max-h-[600px]">
          <Table
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Name" },
              { key: "email", label: "Email" },
              { key: "sessions", label: "Sessions" },
              { key: "date", label: "Date" },
              { key: "time", label: "Time" },
              {
                key: "status",
                label: "Status",
                render: (value: any) => (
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
                render: (_: any, row: AppointmentRow) => {
                  const isDeletedView =
                    (selectedAppointmentType?.name || "").toLowerCase() ===
                    "deleted";

                  const actions = isDeletedView
                    ? [
                        {
                          status: "Restore",
                          icon: (
                            <Clock size={16} className="text-green-400 mr-2" />
                          ),
                          handler: async () => {
                            const res = await fetch(
                              `/api/appointments/${row.id}/restore`,
                              {
                                method: "PATCH",
                              }
                            );
                            if (!res.ok) throw new Error("Failed to restore");
                          },
                        },
                      ]
                    : [
                        {
                          status: "In Progress",
                          icon: (
                            <Clock size={18} className="text-blue-400 mr-2" />
                          ),
                          handler: async () =>
                            fetch(`/api/appointments/${row.id}/status`, {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ status: "In Progress" }),
                            }),
                        },
                        {
                          status: "Delayed",
                          icon: (
                            <Flag size={16} className="text-red-400 mr-2" />
                          ),
                          handler: async () =>
                            fetch(`/api/appointments/${row.id}/status`, {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ status: "Delayed" }),
                            }),
                        },
                        {
                          status: "Finished",
                          icon: (
                            <XCircle size={16} className="text-gray-400 mr-2" />
                          ),
                          handler: async () =>
                            fetch(`/api/appointments/${row.id}/status`, {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ status: "Finished" }),
                            }),
                        },
                        {
                          status: "Delete",
                          icon: (
                            <X size={16} className="text-orange-400 mr-2" />
                          ),
                          handler: async () => {
                            const res = await fetch(
                              `/api/appointments/${row.id}`,
                              {
                                method: "DELETE",
                              }
                            );
                            if (!res.ok) throw new Error("Failed to delete");
                          },
                        },
                      ];

                  return (
                    <div className="relative">
                      {visibleActionRow === row.id ? (
                        <div className="absolute w-[130px] right-5 top-0 z-50 bg-[#1e1e1e] border border-white/20 rounded-md p-2 space-y-1">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-gray-400">
                              Status
                            </span>
                            <X
                              size={16}
                              className="cursor-pointer text-gray-400 hover:text-red-400"
                              onClick={() => setVisibleActionRow(null)}
                            />
                          </div>

                          {actions.map(({ status, icon, handler }) => (
                            <div
                              key={status}
                              className="flex items-center cursor-pointer hover:bg-white/10 px-1 py-1 rounded text-sm"
                              onClick={async () => {
                                try {
                                  await handler();
                                  if (onStatusChange) await onStatusChange();
                                  setVisibleActionRow(null);
                                } catch (err) {
                                  console.error("Error:", err);
                                }
                              }}
                            >
                              {icon}
                              {status}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <Eye
                          className="cursor-pointer text-gray-400 hover:text-gray-300"
                          onClick={() => setVisibleActionRow(row.id)}
                        />
                      )}
                    </div>
                  );
                },
              },
            ]}
            data={paginatedClients}
            selectedClients={selectedClients}
            setSelectedClients={setSelectedClients}
            onRowClick={(row) => setSelectedRow(row)}
          />
        </div>
      </div>

      <div className="flex justify-between items-center mt-4 p-4 text-sm">
        <div>
          {filteredAppointments.length === 0 ? (
            <>0 of 0</>
          ) : (
            <>
              {start + 1} - {Math.min(end, filteredAppointments.length)} of{" "}
              {filteredAppointments.length}
            </>
          )}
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
      {selectedRow && (
        <DetailCard data={selectedRow} onClose={() => setSelectedRow(null)} />
      )}
    </div>
  );
};

export default AppointmentCard;
