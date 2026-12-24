
"use client";

export default function PriorityPagination({
  currentPage,
  totalPages,
  startIndex,
  endIndex,
  totalItems,
  onPageChange,
}) {
  return (
    <div className="module-pagination list-designation-pagination">
      <span>
        Showing {startIndex} - {endIndex} of {totalItems} priorities
      </span>

      <div className="list-designation-page-buttons">
        <button
          type="button"
          className="module-page-btn"
          disabled={currentPage === 1}
          onClick={() => onPageChange((page) => page - 1)}
        >
          Previous
        </button>

        <span className="module-page-number">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          className="module-page-btn"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange((page) => page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
