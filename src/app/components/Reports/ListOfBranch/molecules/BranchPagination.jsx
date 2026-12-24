
"use client";

export default function BranchPagination({
  branchesLength,
  currentPage,
  totalPages,
  itemsPerPage,
  setCurrentPage,
}) {
  return (
    <div className="module-pagination list-branch-pagination">
      <span>
        Showing{" "}
        {branchesLength === 0
          ? 0
          : (currentPage - 1) * itemsPerPage + 1}
        {" - "}
        {Math.min(currentPage * itemsPerPage, branchesLength)}
        {" of "}
        {branchesLength} branches
      </span>

      <div className="list-branch-pagination-buttons">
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

        <span className="list-branch-page-number">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          className="module-page-btn"
          onClick={() =>
            setCurrentPage((page) => Math.min(totalPages, page + 1))
          }
          disabled={currentPage === totalPages || branchesLength === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}
