"use client";

export default function CategoryPagination({
  currentPage,
  totalPages,
  firstRecord,
  lastRecord,
  totalCategories,
  onPageChange,
}) {
  return (
    <div className="module-pagination">
      <span>
        Showing {firstRecord} - {lastRecord} of {totalCategories} categories
      </span>

      <div className="module-page-buttons">
        <button
          type="button"
          className="module-page-btn"
          disabled={currentPage === 1}
          onClick={() =>
            onPageChange((previous) => Math.max(1, previous - 1))
          }
        >
          Previous
        </button>

        <span className="list-category-page-number">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          className="module-page-btn"
          disabled={currentPage === totalPages}
          onClick={() =>
            onPageChange((previous) =>
              Math.min(totalPages, previous + 1)
            )
          }
        >
          Next
        </button>
      </div>
    </div>
  );
}