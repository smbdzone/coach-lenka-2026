"use client";
import Button from "@/app/components/shared/common/Button";
import React from "react";
import Image from "next/image";
import { Search } from "lucide-react";

const page = () => {
  const [search, setSearch] = React.useState("");
  const [isFlex, setIsFlex] = React.useState(true);
  return (
    <div className="px-8">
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
      <div className="flex justify-between items-center">
        <div className="mt-4 relative w-[250px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Clients"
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
            <div className="p-2 absolute top-1 -right-1 bg-white rounded-full w-6 h-6 border-2 text-black border-black flex justify-center items-center ">
              6
            </div>
          </div>

          <Button className="bg-[rgba(241,92,54,1)] px-4 rounded-xl py-3 text-white mt-4 ml-2 flex items-center gap-2">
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
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button className=" px-4 rounded-xl py-3 text-white mt-4 flex items-center gap-2">
            <Image
              src="/images/icons/allOppointments.png"
              alt="Print Appointments"
              width={20}
              height={20}
              className="w-5 h-5"
            />
            All Appointments
          </Button>
          <div className="flex justify-between items-center gap-4 mt-4">
            <Button className="  rounded px-2 py-1 bg-[#191919] border-white/20 border  text-white  flex items-center gap-2">
              <Image
                src="/images/icons/whiteArrowLeft.png"
                alt="Print Appointments"
                width={16}
                height={16}
                className="w-4 h-4"
              />
            </Button>
            <p>April</p>
            <Button className="rounded px-2 py-1 bg-[#191919] border-white/20 border  text-white  flex items-center gap-2">
              <Image
                src="/images/icons/whiteArrowRight.png"
                alt="Print Appointments"
                width={16}
                height={16}
                className="w-4 h-4"
              />
            </Button>
          </div>
        </div>
        <div className="mt-4 bg-[#191919] rounded-lg flex items-center gap-3 px-4 py-2">
          <div
            className={`cursor-pointer ${
              !isFlex ? "bg-[rgba(241,92,54,1)] p-1 rounded" : "text-white"
            }`}
            onClick={() => setIsFlex(false)}
          >
            <Image
              src={"/images/icons/grid.png"}
              width={16}
              alt="Grid image"
              className="w-4 h-4"
              height={16}
            />
          </div>
          <div
            className={`cursor-pointer ${
              isFlex ? "bg-[rgba(241,92,54,1)] p-1 rounded" : "text-white"
            }`}
            onClick={() => setIsFlex(true)}
          >
            <Image
              src={"/images/icons/flex.png"}
              width={16}
              alt="Grid image"
              className="w-4 h-4"
              height={16}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
