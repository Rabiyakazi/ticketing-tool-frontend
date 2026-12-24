
"use client";

export default function DepartmentPagination({
  totalDepartments,
  currentPage,
  totalPages,
  itemsPerPage,
  setCurrentPage,
}) {
  return (
    <div className="module-pagination list-department-pagination">
      <span>
        Showing{" "}
        {totalDepartments === 0
          ? 0
          : (currentPage - 1) * itemsPerPage + 1}
        {" - "}
        {Math.min(currentPage * itemsPerPage, totalDepartments)}
        {" of "}
        {totalDepartments} departments
      </span>

      <div className="list-department-pagination-buttons">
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

        <span className="list-department-page-number">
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
            currentPage === totalPages || totalDepartments === 0
          }
        >
          Next
        </button>
      </div>
    </div>
  );
}
