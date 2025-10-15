"use client";

import { signOut } from "next-auth/react";
import Image from "next/image";

export default function LogoutButton() {
  return (
    <div
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="mt-auto px-4 py-2 rounded-md text-white cursor-pointer hover:bg-[#383838] transition"
    >
      <div className="flex items-center gap-2">
        <Image
          src="/images/icons/ic_round-logout.png"
          alt="Logout"
          width={20}
          height={20}
        />
        <p>Logout</p>
      </div>
    </div>
  );
}
