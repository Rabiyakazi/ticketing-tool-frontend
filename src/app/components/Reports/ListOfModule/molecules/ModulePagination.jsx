
"use client";

export default function ModulePagination({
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
        Showing {startIndex} - {endIndex} of {totalItems} modules
      </span>

      <div className="list-designation-page-buttons">
        <button
          type="button"
          className="module-page-btn"
          onClick={() => onPageChange((page) => page - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span className="module-page-number">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          className="module-page-btn"
          onClick={() => onPageChange((page) => page + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
