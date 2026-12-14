import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Reusable 0-indexed Pagination bar (default page = 0, size = 10).
 * Displays 1-based page numbers to the user while emitting 0-based page indices.
 */
const Pagination = ({ meta, page = 0, totalPages: propTotalPages, total: propTotal, size = 10, onPageChange }) => {
  const currentPage = meta?.page ?? page ?? 0;
  const pageSize = meta?.size ?? meta?.limit ?? size ?? 10;
  const total = meta?.total ?? propTotal ?? 0;
  const totalPages = meta?.totalPages ?? propTotalPages ?? (pageSize > 0 ? Math.ceil(total / pageSize) : 1);

  if (!totalPages || totalPages <= 1) return null;

  const startItem = total === 0 ? 0 : currentPage * pageSize + 1;
  const endItem = Math.min((currentPage + 1) * pageSize, total);

  // Build compact page number window (max 5 buttons)
  const pages = [];
  const windowStart = Math.max(0, Math.min(currentPage - 2, totalPages - 5));
  const windowEnd = Math.min(totalPages - 1, windowStart + 4);
  for (let p = windowStart; p <= windowEnd; p++) {
    pages.push(p);
  }

  return (
    <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60">
      <div className="text-xs text-slate-600 dark:text-slate-400">
        Showing <span className="font-semibold text-slate-900 dark:text-white">{startItem}</span>
        –<span className="font-semibold text-slate-900 dark:text-white">{endItem}</span> of{' '}
        <span className="font-semibold text-slate-900 dark:text-white">{total}</span> items (Page{' '}
        <span className="font-semibold text-amber-600 dark:text-amber-400">{currentPage + 1}</span> of {totalPages})
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 0}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Prev
        </button>

        {windowStart > 0 && (
          <>
            <button
              type="button"
              onClick={() => onPageChange(0)}
              className="w-8 h-8 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              1
            </button>
            {windowStart > 1 && <span className="px-1 text-xs text-slate-400">…</span>}
          </>
        )}

        {pages.map((p) => {
          const isActive = p === currentPage;
          return (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-amber-500 text-slate-950 border border-amber-500 shadow-sm'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {p + 1}
            </button>
          );
        })}

        {windowEnd < totalPages - 1 && (
          <>
            {windowEnd < totalPages - 2 && <span className="px-1 text-xs text-slate-400">…</span>}
            <button
              type="button"
              onClick={() => onPageChange(totalPages - 1)}
              className="w-8 h-8 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages - 1}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Next
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
