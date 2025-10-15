import { X } from "lucide-react";

type DetailCardProps = {
  data: any;
  onClose: () => void;
};

// Helper function to format ISO date → dd/mm/yyyy
const formatDate = (dateString: string) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

const DetailCard = ({ data, onClose }: DetailCardProps) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-[#191919] rounded-xl p-6 w-[350px] border border-white/20 relative shadow-lg max-h-[90vh] overflow-y-auto custom-scrollbar">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 cursor-pointer bg-[rgba(241,92,54,1)] hover:bg-[rgba(241,92,54,0.8)] text-white rounded-full p-1.5 flex items-center justify-center transition-all"
        >
          <X size={16} />
        </button>

        <h2 className="text-lg font-semibold mb-4">Details</h2>

        <div className="space-y-1.5 text-sm">
          {[
            { label: "ID", value: `#${data.id}` },
            { label: "Name", value: data.name, highlight: true },
            { label: "Email", value: data.email },
            { label: "Phone", value: data.phone || "-" },
            { label: "Sessions", value: data.sessions },
            { label: "Time", value: data.time },
            // 🗓 format date fields below
            { label: "Start-Date", value: formatDate(data.startDate) },
            { label: "Class-Title", value: data.classTitle },
            { label: "Booking-Date", value: formatDate(data.createdAt) },
            { label: "Price", value: data.price },
            {
              label: "Status",
              value: (
                <span className="px-2 py-1 bg-[rgba(255,149,0,0.2)] text-[rgba(255,149,0,1)] rounded-md text-xs">
                  {data.status}
                </span>
              ),
            },
            // { label: "Location", value: data.location },
          ].map(({ label, value, highlight }) => (
            <div
              key={label}
              className="flex items-start border-b border-[#D9D9D940] pb-1"
            >
              <span className="text-gray-400 min-w-[110px]">{label}:</span>
              <span
                className={`flex-1 break-words ${
                  highlight ? "text-[rgba(241,92,54,1)] font-medium" : ""
                }`}
              >
                {value}
              </span>
            </div>
          ))}

          {/* Message field - multiline support */}
          <div className="flex items-start gap-[5px]">
            <span className="text-gray-400 min-w-[110px]">Message:</span>
            <span className="flex-1 break-words whitespace-pre-wrap">
              {data.message || "-"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailCard;
