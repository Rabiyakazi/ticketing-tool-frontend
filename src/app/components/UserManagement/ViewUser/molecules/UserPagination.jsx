
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function UserPagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  return (
    <div className="view-user-pagination">
      <span>
        Page {currentPage} of {totalPages}
      </span>

      <div className="view-user-pagination-buttons">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
          title="Previous Page"
        >
          <ChevronLeft size={17} />
        </button>

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() =>
            setCurrentPage((page) => Math.min(totalPages, page + 1))
          }
          title="Next Page"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}
