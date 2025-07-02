"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { clients as initialClients } from "@/app/data/client"; // renamed to avoid conflict
import { ChevronUp, Delete } from "lucide-react";
import Button from "../shared/common/Button";
import DeletePopUp from "../shared/common/DeletePopUp";
import Table from "../shared/common/Table";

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
  const [clientList, setClientList] = useState<Client[]>(initialClients);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [selectedClients, setSelectedClients] = useState<number[]>([]);
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [isDeleteYes, setIsDeleteYes] = useState<boolean>(false);

  useEffect(() => {
    setPage(1); // reset to page 1 when search changes
  }, [search]);

  const filteredClients = clientList.filter((client) =>
    client.name.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredClients.length / rowsPerPage);
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedClients = filteredClients.slice(start, end);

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
        prev.filter((client) => !selectedClients.includes(client.id)),
      );
      setSelectedClients([]);
      setIsDeleteYes(false);
    }
  }, [isDeleteYes]);

  return (
    <div className="bg-[#272727] text-white">
      <div className="border border-white/20 rounded-lg">
        <div className="flex justify-between items-center p-4 mb-4">
          <h2 className="text-lg font-semibold">All Clients</h2>
          <div className="flex gap-4">
            <Button
              type="button"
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
          {/* <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b border-gray-700">
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Sessions</th>
                <th className="p-3">Classes</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {paginatedClients.map((client, index) => {
                const isLastRow = index === paginatedClients.length - 1;
                return (
                  <tr
                    key={client.id}
                    className={`border-b ${
                      index % 2 === 0 ? "bg-[#1c1c1c]" : "bg-[#272727]"
                    } border-gray-800   `}
                  >
                    <td
                      className={`p-3 text-gray-400 ${
                        isLastRow ? "rounded-bl-lg" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedClients.includes(client.id)}
                            className="peer appearance-none w-4 h-4 border border-white/30 bg-transparent rounded checked:bg-[rgba(241,92,54,0.2)] checked:border-[rgba(241,92,54,1)]"
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedClients((prev) => [
                                  ...prev,
                                  client.id,
                                ]);
                              } else {
                                setSelectedClients((prev) =>
                                  prev.filter((id) => id !== client.id),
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
                        #{client.id}
                      </div>
                    </td>
                    <td className="p-3 flex items-center gap-2">
                      <Image
                        src={client.image}
                        alt={client.name}
                        width={28}
                        height={28}
                        className="rounded-full object-cover"
                      />
                      {client.name}
                    </td>
                    <td className="p-3">{client.email}</td>
                    <td className="p-3">{client.sessions}</td>
                    <td className="p-3">{client.classes}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          client.status === "Active"
                            ? "bg-green-700 text-green-200"
                            : "bg-gray-700 text-gray-400"
                        }`}
                      >
                        {client.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table> */}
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
                      width={28}
                      height={28}
                      className="rounded-full object-cover"
                    />
                    {row.name}
                  </div>
                ),
              },
              { key: "email", label: "Email" },
              { key: "sessions", label: "Sessions" },
              { key: "classes", label: "Classes" },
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
    </div>
  );
};

export default ClientsTable;
