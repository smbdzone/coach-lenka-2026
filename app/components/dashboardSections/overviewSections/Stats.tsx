import React from "react";
import Image from "next/image";
type Stat = {
  logo: string;
  value: string | number;
  label: string;
};

const Stats: React.FC<{ stat: Stat }> = ({ stat }) => {
  return (
    <div className="bg-[#191919] px-4 py-4 h-[120px] w-[220px] flex flex-col justify-between  rounded-xl ">
      <div className=" flex justify-between items-center mb-2">
        <div className="bg-[rgba(255,255,255,0.2)] p-2 rounded-lg">
          <Image
            width={28}
            height={28}
            src={stat.logo}
            alt={stat.label}
            className="w-7 h-7 "
          />
        </div>
        <p className="text-[30px] font-bold">{stat.value}</p>
      </div>
      <div className="text-sm text-white">{stat.label}</div>
    </div>
  );
};

export default Stats;
