"use client";

import Button from "@/app/components/shared/common/Button";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

type TableProps = {
  columns: { key: string; label: string }[];
  data: Record<string, React.ReactNode>[];
};

const Table: React.FC<TableProps> = ({ columns, data }) => (
  <div className="mt-6 max-w-4xl border border-white/20 rounded-lg overflow-hidden">
    <table className="w-full text-left border-collapse">
      <thead className="border-b border-white/20">
        <tr>
          {columns.map((col) => (
            <th key={col.key} className="p-4 font-semibold text-white">
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="hover:bg-white/5 transition">
            {columns.map((col) => (
              <td key={col.key} className="p-4 text-white/90 text-[14px]">
                {row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const columns = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "email", label: "Email" },
  { key: "number", label: "Number" },
];

const Page = () => {
  const [adminData, setAdminData] = useState<any>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/admins/me", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch profile");
        const data = await res.json();
        setAdminData(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProfile();
  }, []);

  const data = adminData
    ? [
        {
          name: adminData.name,
          role: "Admin",
          email: adminData.email,
          number: "+971 123 123 12", // static or fetched later
        },
      ]
    : [];

  return (
    <div>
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
            {adminData ? adminData.name?.slice(0, 2).toUpperCase() : "LK"}
          </Button>
        </div>
      </div>

      <div>
        <h1 className="font-semibold text-[30px]">Profile Details</h1>
      </div>

      {adminData ? (
        <Table columns={columns} data={data} />
      ) : (
        <p className="text-gray-400 mt-4">Loading profile...</p>
      )}
    </div>
  );
};

export default Page;
