import React from "react";
import Image from "next/image";

type Column = {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
};

type TableProps = {
  columns: {
    key: string;
    label: React.ReactNode;
    render?: (value: any, row: any) => React.ReactNode;
  }[];
  data: any[];
  selectedClients: (string | number)[];
  setSelectedClients: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  onRowClick?: (row: any) => void;
};

const Table = ({
  columns,
  data,
  selectedClients,
  setSelectedClients,
  onRowClick,
}: TableProps) => {
  return (
    <table className="min-w-full text-sm">
      <thead>
        <tr className="text-left border-b border-white/20">
          {columns.map((column, index) => (
            <th
              key={index}
              className={`p-3 ${index === 0 ? "rounded-tl-lg" : ""} ${
                index === columns.length - 1 ? "rounded-tr-lg" : ""
              }`}
            >
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => {
          const isLastRow = rowIndex === data.length - 1;
          return (
            <tr
              key={row.id}
              className={`border-b ${
                rowIndex % 2 === 0 ? "bg-[#1c1c1c]" : "bg-[#272727]"
              } border-gray-800`}
            >
              {columns.map((column, colIndex) => (
                <td
                  key={column.key}
                  className={`p-3 ${colIndex === 0 ? "text-gray-400" : ""} ${
                    isLastRow && colIndex === 0 ? "rounded-bl-lg" : ""
                  }`}
                >
                  {column.key === "name" ? (
                    <span
                      onClick={() => onRowClick && onRowClick(row)}
                      className="cursor-pointer hover:underline"
                    >
                      {column.render
                        ? column.render(row[column.key], row)
                        : row[column.key]}
                    </span>
                  ) : column.render ? (
                    column.render(row[column.key], row)
                  ) : (
                    row[column.key]
                  )}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default Table;
