"use client";

import React, { useEffect, useState } from "react";
import Button from "../shared/common/Button";
import Image from "next/image";
import Table from "../shared/common/Table";
import { Check, X } from "lucide-react";
import DeletePopUp from "../shared/common/DeletePopUp";
import {
  fetchAllClasses,
  updateClassStatus,
  deleteClass,
} from "@/app/services/classService";

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];

const ClassCard = () => {
  interface DisplayClass {
    id: number;
    name: string;
    description: string;
    availability: string;
    status: string;
  }

  const [classList, setClassList] = useState<DisplayClass[]>([]);
  const [selectedClasses, setSelectedClasses] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [visibleActionRow, setVisibleActionRow] = useState<number | null>(null);
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [isDeleteYes, setIsDeleteYes] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadClasses = async () => {
      try {
        setLoading(true);
        const data = await fetchAllClasses();
        const formatted = data.map((item: any) => ({
          id: item.id,
          name: item.title,
          description: item.description,
          availability: "Available",
          status: "Active",
        }));
        setClassList(formatted);
      } catch (error) {
        console.error("Failed to load classes:", error);
      } finally {
        setLoading(false);
      }
    };

    loadClasses();
  }, []);

  const totalPages = Math.ceil(classList.length / rowsPerPage);
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedClasses = classList.slice(start, end);

  const handleDeleteClients = () => {
    if (selectedClasses.length === 0) {
      alert("Please select at least one class to delete.");
      return;
    }
    setShowPopup(true);
  };

  useEffect(() => {
    if (isDeleteYes) {
      setClassList((prev) =>
        prev.filter((classItem) => !selectedClasses.includes(classItem.id))
      );
      setSelectedClasses([]);
      setIsDeleteYes(false);
    }
  }, [isDeleteYes, selectedClasses]);

  const handleDeleteClass = (id: number) => {
    if (selectedClasses.length > 0) {
      setSelectedClasses([id]);
      setShowPopup(true);
    } else {
      alert("Please select a class to delete.");
      return;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-gray-400 text-sm">Loading classes...</p>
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
              onClick={() => handleDeleteClients()}
            >
              <Image
                src={"/images/icons/delete.png"}
                width={16}
                height={16}
                className="w-4 h-4"
                alt="Delete Icon"
              />
            </Button>
            {start + 1} - {Math.min(end, classList.length)}{" "}
            <span className="text-white/20">of {classList.length}</span>
          </div>
        </div>

        <div className="overflow-x-auto ovreflow-y-auto custom-scrollbar max-h-[600px]">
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
              { key: "availability", label: "Availability" },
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
                                setClassList((prev) =>
                                  prev.map((cls) =>
                                    cls.id === row.id ? { ...cls, status } : cls
                                  )
                                );
                                setVisibleActionRow(null);
                              } catch {
                                alert("Failed to update status");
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
                              setClassList((prev) =>
                                prev.filter((cls) => cls.id !== row.id)
                              );
                              setVisibleActionRow(null);
                            } catch {
                              alert("Failed to delete class");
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

      {showPopup && (
        <DeletePopUp
          showPopup={showPopup}
          setShowPopup={setShowPopup}
          setIsDeleteYes={setIsDeleteYes}
          clientLength={selectedClasses.length}
          whichType="class"
        />
      )}
    </div>
  );
};

export default ClassCard;
