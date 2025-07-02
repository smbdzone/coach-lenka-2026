import React, { useEffect, useState } from "react";
import Button from "../shared/common/Button";
import Image from "next/image";
import { classes } from "@/app/data/classes";
import Table from "../shared/common/Table";
import { Check, Eye, X } from "lucide-react";
import DeletePopUp from "../shared/common/DeletePopUp";

export interface Class {
  id: number;
  name: string;
  description: string;
  availability: string;
  status: "Active" | "In Progress" | "Completed" | "Delayed" | "Draft";
  image: string;
}

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];

const ClassCard = () => {
  const [classList, setClassList] = useState<Class[]>(classes);
  const [selectedClasses, setSelectedClasses] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [visibleActionRow, setVisibleActionRow] = useState<number | null>(null);
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [isDeleteYes, setIsDeleteYes] = useState<boolean>(false);

  const totalPages = Math.ceil(classList.length / rowsPerPage);
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedClasses = classList.slice(start, end);
  const handleDeleteClients = () => {
    if (selectedClasses.length === 0) {
      alert("Please select at least one client to delete.");
      return;
    }
    setShowPopup(true);
  };

  useEffect(() => {
    if (isDeleteYes) {
      setClassList((prev) =>
        prev.filter((classItem) => !selectedClasses.includes(classItem.id)),
      );
      setSelectedClasses([]);
      setIsDeleteYes(false);
    }
  }, [isDeleteYes]);

  const handleDeleteClass = (id: number) => {
    if (selectedClasses.length > 0) {
      setSelectedClasses([id]);
      setShowPopup(true);
    } else {
      alert("Please select a class to delete.");
      return;
    }
  };

  useEffect(() => {
    if (isDeleteYes) {
      setClassList((prev) =>
        prev.filter((classItem) => !selectedClasses.includes(classItem.id)),
      );
      setSelectedClasses([]);
      setIsDeleteYes(false);
      setShowPopup(false);
    }
  }, [isDeleteYes]);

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
                        checked={selectedClasses.includes(row.id)}
                        className="peer appearance-none w-4 h-4 border border-white/30 bg-transparent rounded checked:bg-[rgba(241,92,54,0.2)] checked:border-[rgba(241,92,54,1)]"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedClasses((prev) => [...prev, row.id]);
                          } else {
                            setSelectedClasses((prev) =>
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
                label: "Class Name",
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
              { key: "description", label: "Description" },
              { key: "availability", label: "Availability" },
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
                        <div
                          className="p-1 px-2 rounded-full border cursor-pointer"
                          style={{
                            backgroundColor: "rgba(5, 193, 104, 0.2)",
                            borderColor: "rgba(5, 193, 104, 0.5)",
                          }}
                          onClick={() => {
                            console.log("Accepted:", row.id);
                            handleDeleteClass(row.id);
                            setVisibleActionRow(null);
                          }}
                        >
                          <Check
                            size={16}
                            style={{ color: "rgba(5, 193, 104, 1)" }}
                          />
                        </div>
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
                      <Image
                        src={"/images/icons/Edit.png"}
                        alt="Edit Icon"
                        height={16}
                        width={16}
                        className="w-4 h-4 text-red-500"
                        onClick={() => setVisibleActionRow(row.id)}
                      />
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
      {/* Pagination Controls */}
    </div>
  );
};

export default ClassCard;
