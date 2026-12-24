"use client";

export default function RolePagination({
  currentPage,
  totalPages,
  totalRoles,
  itemsPerPage,
  onPageChange,
}) {
  const start =
    totalRoles === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;

  const end = Math.min(currentPage * itemsPerPage, totalRoles);

  return (
    <div className="module-pagination">
      <span>
        Showing {start} - {end} of {totalRoles} roles
      </span>

      <div className="module-page-buttons">
        <button
          type="button"
          className="module-page-btn"
          onClick={() =>
            onPageChange((page) => Math.max(1, page - 1))
          }
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span>
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          className="module-page-btn"
          onClick={() =>
            onPageChange((page) => Math.min(totalPages, page + 1))
          }
          disabled={currentPage === totalPages || totalRoles === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}