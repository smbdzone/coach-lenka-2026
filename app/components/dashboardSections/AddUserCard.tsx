"use client";

import { useState } from "react";
import { Search, Plus } from "lucide-react";
import CustomSelect from "../shared/common/SelectField";
import Button from "../shared/common/Button";
import Image from "next/image";
import { set } from "date-fns";

interface RoleOption {
  value: string;
  label: string;
}

export default function AddNewUser({
  setIsAddNewMember,
}: {
  setIsAddNewMember?: (value: boolean) => void;
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [users, setUsers] = useState([
    { email: "usmashaykh@gmail.com", role: "Monitor" },
  ]);

  const handleAdd = () => {
    if (email && role) {
      console.log("Adding user:", { email, role });
      setUsers((prev) => [...prev, { email, role }]);
      setEmail("");
      setRole("");
    }
  };

  const roles: RoleOption[] = [
    { value: "admin", label: "Admin" },
    { value: "editor", label: "Editor" },
    { value: "monitor", label: "Monitor" },
  ];

  return (
    <div className="bg-[#272727] p-6 absolute top-40 right-40 rounded-lg max-w-2xl mx-auto text-white">
      <div className="space-y-4">
        {/* Email Input */}
        <div className="flex items-center gap-2">
          <div className="relative max-w-full">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-white/20 outline-none text-white placeholder:text-gray-400 rounded-lg px-3 py-2 pr-10"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          <div className="w-[250px]">
            <CustomSelect
              options={roles}
              value={role}
              onSelect={(selected) => setRole(selected.value)}
            />
          </div>
        </div>

        {/* Role Dropdown and Add Button */}
        <div>
          <Button
            onClick={() => {
              setIsAddNewMember?.(false);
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
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
