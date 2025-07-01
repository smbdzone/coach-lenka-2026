"use client";
import Button from "@/app/components/shared/common/Button";
import React, { useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { clients } from "@/app/data/client";
import ClientsTable from "@/app/components/dashboardSections/ClientCards";

const page = () => {
  const [search, setSearch] = useState("");
  return (
    <div className="px-8">
      <div className="flex justify-between">
        <h1 className="text-[30px] font-bold">Clients</h1>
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
      {/* input field */}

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
      <div className="mt-6">
        <ClientsTable search={search} />
      </div>
    </div>
  );
};

export default page;
