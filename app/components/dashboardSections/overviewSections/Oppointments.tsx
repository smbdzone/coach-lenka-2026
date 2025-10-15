import { ChevronRight } from "lucide-react";
import Link from "next/link";
import React from "react";

type Appointment = {
  status: string;
  count: number;
  color: string;
};

const Appointments = ({ appointments }: { appointments: Appointment[] }) => {
  return (
    <div>
      <div className=" rounded-xl flex justify-between items-center">
        <h1 className="text-[24px] font-semibold">Appointments</h1>
        <div className="flex items-center gap-2 mt-4">
          <Link
            href={"/dashboard/appointments"}
            className="text-[15px] font-[400]"
          >
            More
          </Link>
          <ChevronRight className="w-4 h-4 inline-block  text-white" />
        </div>
      </div>
      <div className="border border-white/20 rounded-xl  mt-4">
        {appointments.map((appointment, index) => (
          <div
            key={index}
            className={` ${
              index % 2 !== 0 ? "bg-[#191919]" : ""
            } border-b border-white/20 p-4 py-6 flex justify-between ${
              index === 0 ? "rounded-t-xl" : " "
            } items-center ${
              index === appointments.length - 1 ? "rounded-b-xl" : ""
            } `}
          >
            <h2 className="text-[15px] font-[600]">{appointment.status}</h2>
            <p className="text-[15px] font-[600] flex items-center gap-2">
              {appointment.count}
              <ChevronRight className="w-4 h-4 inline-block  text-white" />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Appointments;
