"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import Button from "../shared/common/Button";
import Image from "next/image";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function AddNewUser({
  setIsAddNewMember,
}: {
  setIsAddNewMember?: (value: boolean) => void;
}) {
  const queryClient = useQueryClient();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Add Admin Mutation (the Admin table has no role column, so no role is sent)
  const addAdminMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to add admin");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] });
      toast.success("Team member added");
      setIsAddNewMember?.(false);
      setName("");
      setEmail("");
      setPassword("");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to add admin");
    },
  });

  const handleAdd = () => {
    if (!name || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }
    addAdminMutation.mutate();
  };

  return (
    <div className="bg-[#272727] p-6 absolute top-40 right-40 rounded-lg max-w-2xl mx-auto text-white shadow-lg z-50">
      {/* X Close Button */}
      <button
        onClick={() => setIsAddNewMember?.(false)}
        className="absolute top-4 right-4 text-white cursor-pointer hover:text-[#F15C36] transition-colors duration-200"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="grid grid-cols-2 gap-4 mt-6">
        {/* Name Input */}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-white/20 outline-none text-white placeholder:text-gray-400 rounded-lg px-3 py-2"
        />

        {/* Email Input */}
        <div className="relative">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-white/20 outline-none text-white placeholder:text-gray-400 rounded-lg px-3 py-2 pr-10"
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>

        {/* Password Input */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-white/20 outline-none text-white placeholder:text-gray-400 rounded-lg px-3 py-2"
        />

        {/* Add Button */}
        <Button
          onClick={handleAdd}
          disabled={addAdminMutation.isPending}
          className="bg-[rgba(241,92,54,1)] px-4 rounded-xl py-3 text-white mt-4 flex items-center gap-2 hover:opacity-90 transition"
        >
          <Image
            src="/images/icons/plus.png"
            alt="Add Member"
            width={16}
            height={16}
            className="w-4 h-4"
          />
          {addAdminMutation.isPending ? "Adding..." : "Add"}
        </Button>
      </div>
    </div>
  );
}
