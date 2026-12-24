
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TicketPagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  return (
    <div className="module-pagination list-tickets-pagination">
      <span>
        Page {currentPage} of {totalPages}
      </span>

      <div className="list-tickets-pagination-buttons">
        <button
          type="button"
          className="module-page-btn"
          disabled={currentPage <= 1}
          onClick={() => setCurrentPage((page) => page - 1)}
        >
          <ChevronLeft size={15} />
          Previous
        </button>

        <button
          type="button"
          className="module-page-btn"
          disabled={currentPage >= totalPages}
          onClick={() => setCurrentPage((page) => page + 1)}
        >
          Next
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
