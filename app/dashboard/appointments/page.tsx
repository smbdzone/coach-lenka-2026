"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import Button from "@/app/components/shared/common/Button";
import AppointmentCard from "@/app/components/dashboardSections/AppointmentCard";
import AddAppointment from "@/app/components/dashboardSections/AppointmentAdd";
import AppointmentGridCalender from "@/app/components/dashboardSections/AppointmentGridCalender";
import { useAppointments } from "@/app/hooks/useAppointments";

const Page = () => {
  const [search, setSearch] = useState("");
  const [isFlex, setIsFlex] = useState(true);
  const [addNewAppointment, setAddNewAppointment] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentAppointmentType, setCurrentAppointmentType] = useState(1);
  const [showAppointmentTypes, setShowAppointmentTypes] = useState(false);
  const [selectedAppointmentType, setSelectedAppointmentType] = useState({
    name: "All Appointments",
  });

  // ✅ use React Query hook
  const { data: appointments = [], isLoading, refetch } = useAppointments();

  const appointmentTypes = [
    { id: 1, name: "All Appointments" },
    { id: 2, name: "Pending" },
    { id: 4, name: "Finished" },
    { id: 5, name: "In Progress" },
    { id: 6, name: "Delayed" },
  ];

  useEffect(() => {
    const currentType = appointmentTypes.find(
      (type) => type.id === currentAppointmentType
    );
    if (currentType) {
      setSelectedAppointmentType(currentType);
    }
  }, [currentAppointmentType]);

  const goToPreviousMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  };

  const goToNextMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  };

  return (
    <div className="px-2">
      <div className="flex justify-between">
        <h1 className="text-[30px] font-bold">Appointments</h1>
        <div className="flex gap-2">
          <Button
            type="button"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-700 bg-transparent"
          >
            <Image
              src="/images/icons/bell.png"
              alt="Notifications"
              width={20}
              height={20}
              className="w-5 h-5"
            />
          </Button>
          <Button
            type="button"
            className="w-9 h-9 rounded-full border border-gray-700 bg-transparent"
          >
            LK
          </Button>
        </div>
      </div>

      {/* Search + Add */}
      <div className="flex justify-between items-center relative">
        <div className="mt-4 relative w-[250px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full h-12 px-4 border border-gray-700 rounded-lg bg-transparent text-white focus:outline-none focus:border-[rgba(241,92,54,1)]"
          />
          <Button
            type="button"
            className="absolute right-2 top-2 h-8 w-8 flex items-center justify-center text-white"
          >
            <Search className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-2">
          <div className="relative">
            <Button className="bg-[rgba(255,149,0,1)] px-4 rounded-xl py-3 text-white mt-4 flex items-center gap-2">
              <Image
                src="/images/icons/pending.png"
                alt="Add Appointment"
                width={20}
                height={20}
                className="w-5 h-5 "
              />
              Pending
            </Button>
            <div className="p-2 absolute top-1 -right-1 bg-white rounded-full min-w-6 h-6 border-2 text-black border-black flex justify-center items-center text-[13px] font-semibold">
              {isLoading
                ? "…"
                : appointments.filter((a: any) => a.status === "pending")
                    .length}
            </div>
          </div>

          <Button
            onClick={() => setAddNewAppointment(true)}
            className="bg-[#df6648] px-4 rounded-xl py-3 text-white mt-4 ml-2 flex items-center gap-2"
          >
            <Image
              src="/images/icons/plus.png"
              alt="Add Appointment"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            Add Appointment
          </Button>
        </div>

        {addNewAppointment && (
          <div className="absolute top-20 right-0">
            <AddAppointment setAddNewAppointment={setAddNewAppointment} />
          </div>
        )}
      </div>

      {/* Type & Calendar controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 relative">
          <Button
            onClick={() => setShowAppointmentTypes(!showAppointmentTypes)}
            className="px-4 rounded-xl py-3 text-white mt-4 flex items-center gap-2"
          >
            <Image
              src="/images/icons/allOppointments.png"
              alt="Print Appointments"
              width={20}
              height={20}
              className="w-5 h-5"
            />
            <span className="text-white font-semibold">
              {selectedAppointmentType.name}
            </span>
          </Button>

          {showAppointmentTypes && (
            <div className="absolute top-15 flex flex-col pb-4 left-5 bg-[#191919] rounded-lg shadow-lg z-10">
              {appointmentTypes.map((type) => (
                <Button
                  key={type.id}
                  onClick={() => {
                    setCurrentAppointmentType(type.id);
                    setShowAppointmentTypes(false);
                  }}
                  className={`px-3 text-sm py-2 text-white hover:bg-[rgba(241,92,54,0.1)] ${
                    currentAppointmentType === type.id
                      ? "bg-[rgba(241,92,54,1)]"
                      : ""
                  }`}
                >
                  {type.name}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Appointment List */}
      {isFlex ? (
        <div className="px-2">
          {isLoading ? (
            <p className="text-gray-400">Loading...</p>
          ) : (
            <AppointmentCard
              selectedAppointmentType={selectedAppointmentType}
              appointments={appointments}
              search={search}
              onStatusChange={refetch} // 🔄 refetch data when status updates
            />
          )}
        </div>
      ) : (
        <AppointmentGridCalender
          goToPreviousMonth={goToPreviousMonth}
          goToNextMonth={goToNextMonth}
          currentDate={currentDate}
        />
      )}
    </div>
  );
};

export default Page;
