
"use client";

export default function DesignationPagination({
  totalDesignations,
  currentPage,
  totalPages,
  itemsPerPage,
  setCurrentPage,
}) {
  return (
    <div className="module-pagination list-designation-pagination">
      <span>
        Showing{" "}
        {totalDesignations === 0
          ? 0
          : (currentPage - 1) * itemsPerPage + 1}
        {" - "}
        {Math.min(
          currentPage * itemsPerPage,
          totalDesignations
        )}
        {" of "}
        {totalDesignations} designations
      </span>

      <div className="list-designation-page-buttons">
        <button
          type="button"
          className="module-page-btn"
          onClick={() =>
            setCurrentPage((page) => Math.max(1, page - 1))
          }
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span className="list-designation-page-number">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          className="module-page-btn"
          onClick={() =>
            setCurrentPage((page) =>
              Math.min(totalPages, page + 1)
            )
          }
          disabled={
            currentPage === totalPages ||
            totalDesignations === 0
          }
        >
          Next
        </button>
      </div>
    </div>
  );
}
