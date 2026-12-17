"use client";

import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Button from "../shared/common/Button";
import Image from "next/image";
import Table from "../shared/common/Table";
import DeletePopUp from "../shared/common/DeletePopUp";
import {
  fetchAllClasses,
  updateClassStatus,
  deleteClass,
} from "@/app/services/classService";
import { paginate } from "@/app/utils/pagination";

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];

// Shared with ClassAdd so a new class refreshes this list.
export const ADMIN_CLASSES_QUERY_KEY = ["admin-classes"];

interface DisplayClass {
  id: number;
  name: string;
  description: string;
  status: string;
}

const ClassCard = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: ADMIN_CLASSES_QUERY_KEY,
    queryFn: fetchAllClasses,
  });

  const [selectedClasses, setSelectedClasses] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [visibleActionRow, setVisibleActionRow] = useState<number | null>(null);
  const [showPopup, setShowPopup] = useState<boolean>(false);

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ADMIN_CLASSES_QUERY_KEY });

  const classList: DisplayClass[] = (data || []).map((item) => ({
    id: item.id,
    name: item.title,
    description: item.description,
    status: item.status,
  }));

  const pager = paginate(classList.length, page, rowsPerPage);
  const paginatedClasses = classList.slice(pager.start, pager.end);

  const handleDeleteSelected = () => {
    if (selectedClasses.length === 0) {
      alert("Please select at least one class to delete.");
      return;
    }
    setShowPopup(true);
  };

  // Called by DeletePopUp's "Yes": deletes the selected classes via the API
  const confirmDeleteSelected = async () => {
    const ids = [...selectedClasses];
    const results = await Promise.allSettled(ids.map((id) => deleteClass(id)));
    const failed = results.filter((r) => r.status === "rejected").length;
    if (failed > 0) {
      toast.error(`Failed to delete ${failed} of ${ids.length} classes`);
    } else {
      toast.success(
        ids.length === 1 ? "Class deleted" : `${ids.length} classes deleted`
      );
    }
    setSelectedClasses([]);
    refresh();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-gray-400 text-sm">Loading classes...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-red-400 text-sm">Failed to load classes</p>
      </div>
    );
  }

  return (
    <div>
      <div className="border border-white/20 rounded-lg">
        <div className="flex justify-between items-center p-4 mb-4">
          <h2 className="text-lg font-semibold">Class List</h2>
          <div className="flex items-center gap-2">
            <Button
              className="border-r px-3 border-white/20"
              onClick={() => handleDeleteSelected()}
            >
              <Image
                src={"/images/icons/delete.png"}
                width={16}
                height={16}
                className="w-4 h-4"
                alt="Delete Icon"
              />
            </Button>
            {pager.label}
          </div>
        </div>

        <div className="overflow-x-auto overflow-y-auto custom-scrollbar max-h-[600px]">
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
                        checked={selectedClasses.includes(row.id)}
                        className="peer appearance-none w-4 h-4 border border-white/30 bg-transparent rounded checked:bg-[rgba(241,92,54,0.2)] checked:border-[rgba(241,92,54,1)]"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedClasses((prev) => [...prev, row.id]);
                          } else {
                            setSelectedClasses((prev) =>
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
              { key: "name", label: "Class Name" },
              { key: "description", label: "Description" },
              {
                key: "status",
                label: "Status",
                render: (value) => (
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      value === "Active"
                        ? "bg-[rgba(5,193,104,0.2)] text-[rgba(5,193,104,1)]"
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
                  <div className="relative">
                    <Image
                      src={"/images/icons/Edit.png"}
                      alt="Edit Icon"
                      height={16}
                      width={16}
                      className="w-4 h-4 cursor-pointer"
                      onClick={() =>
                        setVisibleActionRow(
                          visibleActionRow === row.id ? null : row.id
                        )
                      }
                    />
                    {visibleActionRow === row.id && (
                      <div className="absolute right-0 mt-2 bg-[#191919] border border-white/20 rounded-md shadow-lg z-10 w-28 text-sm">
                        {["Active", "Draft"].map((status) => (
                          <div
                            key={status}
                            className="px-3 py-2 hover:bg-white/10 cursor-pointer"
                            onClick={async () => {
                              try {
                                await updateClassStatus(row.id, status);
                                setVisibleActionRow(null);
                                refresh();
                              } catch {
                                toast.error("Failed to update status");
                              }
                            }}
                          >
                            {status}
                          </div>
                        ))}

                        <div
                          className="px-3 py-2 hover:bg-red-500/30 text-red-400 cursor-pointer"
                          onClick={async () => {
                            if (
                              !confirm(
                                "Are you sure you want to delete this class?"
                              )
                            )
                              return;
                            try {
                              await deleteClass(row.id);
                              setVisibleActionRow(null);
                              setSelectedClasses((prev) =>
                                prev.filter((id) => id !== row.id)
                              );
                              refresh();
                            } catch {
                              toast.error("Failed to delete class");
                            }
                          }}
                        >
                          Delete
                        </div>
                      </div>
                    )}
                  </div>
                ),
              },
            ]}
            data={paginatedClasses}
            selectedClients={selectedClasses}
            setSelectedClients={setSelectedClasses}
          />
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 p-4 text-sm">
        <div>{pager.label}</div>
        <div className="flex gap-2 items-center">
          <label htmlFor="class-rows" className="mr-2">
            Rows per page:
          </label>
          <select
            id="class-rows"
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

      {showPopup && (
        <DeletePopUp
          showPopup={showPopup}
          setShowPopup={setShowPopup}
          setIsDeleteYes={(yes) => {
            if (yes) void confirmDeleteSelected();
          }}
          clientLength={selectedClasses.length}
          whichType="class"
        />
      )}
    </div>
  );
};

export default ClassCard;
