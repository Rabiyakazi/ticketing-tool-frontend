"use client";

export default function ImpactPagination({
  totalItems,
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
}) {
  const startItem =
    totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;

  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="module-pagination list-designation-pagination">
      <span>
        Showing {startItem} - {endItem} of {totalItems}
      </span>

      <div className="list-designation-page-buttons">
        <button
          type="button"
          className="module-page-btn"
          disabled={currentPage === 1}
          onClick={() =>
            onPageChange((page) => Math.max(1, page - 1))
          }
        >
          Previous
        </button>

        <span className="module-page-number">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          className="module-page-btn"
          disabled={currentPage >= totalPages}
          onClick={() =>
            onPageChange((page) => Math.min(totalPages, page + 1))
          }
        >
          Next
        </button>
      </div>
    </div>
  );
}