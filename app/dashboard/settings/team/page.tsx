"use client";
import AddNewUser from "@/app/components/dashboardSections/AddUserCard";
import TeamCard from "@/app/components/dashboardSections/TeamCard";
import Button from "@/app/components/shared/common/Button";
import { ArrowLeft, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const TeamPage = () => {
  const [search, setSearch] = useState("");
  const [isAddNewMember, setIsAddNewMember] = useState(false);
  return (
    <div className="relative">
      <div className="flex justify-between">
        <Link
          href={"/dashboard/settings"}
          className="flex items-center gap-1 hover:cursor-pointer"
        >
          <ArrowLeft className="text-white/25 text-sm w-4 h-4" />
          <span className="text-[17px] text-white/25 ">Settings</span>
        </Link>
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
      <div>
        <h1 className="font-semibold text-[30px]">Team Management</h1>
      </div>
      <div className="flex justify-between items-center relative">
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
        <div>
          <Button
            onClick={() => setIsAddNewMember(true)}
            className="bg-[rgba(241,92,54,1)] px-4 rounded-xl py-3 text-white mt-4 ml-2 flex items-center gap-2"
          >
            <Image
              src="/images/icons/plus.png"
              alt="Add Appointment"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            Add Member
          </Button>
        </div>
      </div>
      <div className=" flex justify-center items-center mt-8">
        <TeamCard />
      </div>
      {isAddNewMember && <AddNewUser setIsAddNewMember={setIsAddNewMember} />}
    </div>
  );
};

export default TeamPage;
