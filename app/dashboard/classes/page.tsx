"use client";
import Button from "@/app/components/shared/common/Button";
import React from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import ClassCard from "@/app/components/dashboardSections/ClassCard";
import ClassCreationForm from "@/app/components/dashboardSections/ClassAdd";

const ClassesPage = () => {
  const [search, setSearch] = React.useState("");
  const [addNewClass, setAddNewClass] = React.useState(false);
  return (
    <div className="px-8">
      <div className="flex justify-between">
        <h1 className="text-[30px] font-bold">Classes</h1>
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
      <div className="flex justify-between items-center relative">
        <div className="mt-4 relative w-[250px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search "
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
            onClick={() => {
              setAddNewClass(true);
            }}
            className="bg-[rgba(241,92,54,1)] px-4 rounded-xl py-3 text-white mt-4 ml-2 flex items-center gap-2"
          >
            <Image
              src="/images/icons/plus.png"
              alt="Add Appointment"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            Add New Class
          </Button>
        </div>
        {addNewClass && <ClassCreationForm setAddNewClass={setAddNewClass} />}
      </div>
      <div className="mt-8">
        <ClassCard />
      </div>
    </div>
  );
};

export default ClassesPage;
