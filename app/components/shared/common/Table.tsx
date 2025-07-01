import React from "react";
import Image from "next/image";

type TableProps = {
  columns: string[];
  data: any[];

  selectedClients: number[];
  setSelectedClients: React.Dispatch<React.SetStateAction<number[]>>;
};

const Table = ({
  columns,
  data,

  selectedClients,
  setSelectedClients,
}: TableProps) => {
  return (
    <table className="min-w-full text-sm">
      <thead>
        <tr className="text-left border-b border-gray-700">
          {columns.map((column, index) => (
            <th
              key={index}
              className={`p-3 ${index === 0 ? "rounded-tl-lg" : ""} ${
                index === columns.length - 1 ? "rounded-tr-lg" : ""
              }`}
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((client, index) => {
          const isLastRow = index === data.length - 1;
          return (
            <tr
              key={client.id}
              className={`border-b ${
                index % 2 === 0 ? "bg-[#1c1c1c]" : "bg-[#272727]"
              } border-gray-800   `}
            >
              <td
                className={`p-3 text-gray-400 ${
                  isLastRow ? "rounded-bl-lg" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedClients.includes(client.id)}
                      className="peer appearance-none w-4 h-4 border border-white/30 bg-transparent rounded checked:bg-[rgba(241,92,54,0.2)] checked:border-[rgba(241,92,54,1)]"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedClients((prev) => [...prev, client.id]);
                        } else {
                          setSelectedClients((prev) =>
                            prev.filter((id) => id !== client.id),
                          );
                        }
                      }}
                    />
                    <svg
                      className="absolute w-3 h-3 text-white hidden peer-checked:block left-[2px] top-[3px]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </label>
                  #{client.id}
                </div>
              </td>
              <td className="p-3 flex items-center gap-2">
                <Image
                  src={client.image}
                  alt={client.name}
                  width={28}
                  height={28}
                  className="rounded-full object-cover"
                />
                {client.name}
              </td>
              <td className="p-3">{client.email}</td>
              <td className="p-3">{client.sessions}</td>
              <td className="p-3">{client.classes}</td>
              <td className="p-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    client.status === "Active"
                      ? "bg-green-700 text-green-200"
                      : "bg-gray-700 text-gray-400"
                  }`}
                >
                  {client.status}
                </span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default Table;
