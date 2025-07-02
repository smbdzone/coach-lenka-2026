import Button from "@/app/components/shared/common/Button";
import React from "react";
import Image from "next/image";
import SettingsCard from "@/app/components/dashboardSections/SettingsCard";
import { User, Users } from "lucide-react";

const page = () => {
  return (
    <div className="px-8">
      <div className="flex justify-between">
        <h1 className="text-[30px] font-bold">Settings</h1>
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
      <div className="mt-15">
        <div className="max-w-4xl ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SettingsCard
              title="Profile"
              description="Manage your profile and contact details"
              Icon={"/images/icons/gg_profile.png"}
              href="/dashboard/settings/profile"
            />
            <SettingsCard
              title="Team"
              description="Manage your team roles and their contact details"
              Icon={"/images/icons/ri_team-fill.png"}
              href="/dashboard/settings/team"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
