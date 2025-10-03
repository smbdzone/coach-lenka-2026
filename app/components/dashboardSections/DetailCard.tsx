// app/components/dashboardSections/DetailCard.tsx
import { X } from "lucide-react";

type DetailCardProps = {
  data: any;
  onClose: () => void;
};

const DetailCard = ({ data, onClose }: DetailCardProps) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-[#191919] rounded-xl p-6 w-[350px] border border-white/20 relative shadow-lg">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-red-500 hover:text-red-400 cursor-pointer"
        >
          <X size={20} />
        </button>

        <h2 className="text-lg font-semibold mb-4">Details</h2>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">ID</span>
            <span className="font-medium">#{data.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Name</span>
            <span className="text-[rgba(241,92,54,1)]">{data.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Email</span>
            <span>{data.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Phone</span>
            <span>{data.phone || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Sessions</span>
            <span>{data.sessions}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Time</span>
            <span>{data.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Start-Date</span>
            <span>{data.startDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Class-Title</span>
            <span>{data.classTitle}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Booking-Date</span>
            <span>{data.bookingDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Price</span>
            <span>{data.price}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Status</span>
            <span className="px-2 py-1 bg-[rgba(255,149,0,0.2)] text-[rgba(255,149,0,1)] rounded-md text-xs">
              {data.status}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Location</span>
            <span>{data.location}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Message</span>
            <span className="text-right">{data.message}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailCard;
