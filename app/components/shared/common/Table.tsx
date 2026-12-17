import React from "react";
import Image from "next/image";

type Column = {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
};

// K is the row-id type the caller keeps its selection in (number for most tables, string for admins).
type TableProps<K extends string | number> = {
  columns: {
    key: string;
    label: React.ReactNode;
    render?: (value: any, row: any) => React.ReactNode;
  }[];
  data: any[];
  selectedClients: K[];
  setSelectedClients: React.Dispatch<React.SetStateAction<K[]>>;
  onRowClick?: (row: any) => void;
};

const Table = <K extends string | number>({
  columns,
  data,
  selectedClients,
  setSelectedClients,
  onRowClick,
}: TableProps<K>) => {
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
