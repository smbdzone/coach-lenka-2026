// app/utils/pagination.ts
// Clamped pagination for the dashboard tables: page always stays within
// 1..totalPages (totalPages is at least 1), and empty lists read "0 of 0".

export function paginate(total: number, page: number, rowsPerPage: number) {
  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * rowsPerPage;
  const end = Math.min(start + rowsPerPage, total);
  const label = total === 0 ? "0 of 0" : `${start + 1} - ${end} of ${total}`;
  return {
    totalPages,
    page: current,
    start,
    end,
    label,
    hasPrev: current > 1,
    hasNext: current < totalPages,
  };
}
