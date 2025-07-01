import Button from "@/app/components/shared/common/Button";
import React from "react";
import Image from "next/image";

const page = () => {
  return (
    <div className="px-8">
      <div className="flex justify-between">
        <h1 className="text-[30px] font-bold">Services</h1>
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
    </div>
  );
};

export default page;
