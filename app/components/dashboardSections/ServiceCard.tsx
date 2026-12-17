"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { services } from "@/app/data/services";
import Table from "../shared/common/Table";
import Button from "../shared/common/Button";
import DeletePopUp from "../shared/common/DeletePopUp";

export interface Service {
  id: number;
  title: string;
  status: "Active" | "Draft";
  icon: string;
}

const ServiceCard = () => {
  const [serviceList, setServiceList] = useState<Service[]>(services);
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState<number>(10);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [isDeleteYes, setIsDeleteYes] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const totalPages = Math.ceil(serviceList.length / rowsPerPage);
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedServices = serviceList.slice(start, end);

  const handleDelete = (id: number) => {
    if (selectedServices.length > 0) {
      setSelectedServices([id]);
      setShowPopup(true);
    } else {
      alert("Please select a service to delete.");
      return;
    }
  };

  useEffect(() => {
    if (isDeleteYes) {
      setServiceList((prev) =>
        prev.filter((service) => !selectedServices.includes(service.id)),
      );
      setSelectedServices([]);
      setIsDeleteYes(false);
      setShowPopup(false);
    }
  }, [isDeleteYes, selectedServices]);

  return (
    <div>
      <div className="border border-white/20 rounded-lg">
        <div className="flex justify-between items-center p-4 mb-4">
          <h2 className="text-lg font-semibold">Services</h2>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              {start + 1} - {Math.min(end, serviceList.length)}{" "}
              <span className="text-white/20">of {serviceList.length}</span>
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
                        checked={selectedServices.includes(row.id)}
                        className="peer appearance-none w-4 h-4 border border-white/30 bg-transparent rounded checked:bg-[rgba(241,92,54,0.2)] checked:border-[rgba(241,92,54,1)]"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedServices((prev) => [...prev, row.id]);
                          } else {
                            setSelectedServices((prev) =>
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
                key: "title",
                label: "Service",
                render: (_, row) => (
                  <div className="flex items-center gap-2">
                    <div className="bg-white p-1 rounded">
                      <Image
                        src={row.icon}
                        alt={row.title}
                        width={24}
                        height={24}
                        className="rounded object-cover w-6 h-6"
                      />
                    </div>
                    {row.title}
                  </div>
                ),
              },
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
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      className="relative right-8 px-3"
                      onClick={() => handleDelete(row.id)}
                    >
                      <Image
                        src={"/images/icons/delete.png"}
                        width={20}
                        height={20}
                        className="w-5 h-5"
                        alt="Delete Icon"
                      />
                    </Button>
                  </div>
                ),
              },
            ]}
            data={paginatedServices}
            selectedClients={selectedServices}
            setSelectedClients={setSelectedServices}
          />
        </div>

        {showPopup && (
          <DeletePopUp
            showPopup={showPopup}
            setShowPopup={setShowPopup}
            setIsDeleteYes={setIsDeleteYes}
            whichType="service"
            clientLength={selectedServices.length || 1}
          />
        )}
      </div>
    </div>
  );
};

export default ServiceCard;
