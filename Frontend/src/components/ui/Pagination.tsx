import { ChevronLeft, ChevronRight } from "lucide-react";

import type { PaginationMeta } from "@/lib/apiTypes";

type PaginationProps = {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
};

export const Pagination = ({ meta, onPageChange }: PaginationProps) => {
  const { page, totalPages, total, limit } = meta;

  if (total === 0) {
    return null;
  }

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-1 pt-4 text-sm sm:flex-row">
      <p className="text-text-secondary">
        Showing <span className="font-medium text-text">{start}</span>&ndash;
        <span className="font-medium text-text">{end}</span> of{" "}
        <span className="font-medium text-text">{total}</span>
      </p>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="flex h-8 w-8 items-center justify-center rounded-control border border-border text-text-secondary transition-colors hover:text-text disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="px-2 text-text">
          Page {page} of {Math.max(totalPages, 1)}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
          className="flex h-8 w-8 items-center justify-center rounded-control border border-border text-text-secondary transition-colors hover:text-text disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};
