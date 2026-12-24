"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

const getId = (item) => item?.id ?? item?._id;

export default function CategoryTable({
  paginatedCategories,
  firstRecord,
  departments,
  getCategoryName,
  getSubcategory,
  getDepartment,
  getStatus,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="module-table-wrapper">
      <table className="module-table list-category-table">
        <thead>
          <tr>
            <th>Sl. No.</th>
            <th>Category Name</th>
            <th>Subcategory</th>
            <th>Department</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {paginatedCategories.length > 0 ? (
            paginatedCategories.map((category, index) => (
              <tr
                key={
                  getId(category) ??
                  `${getCategoryName(category)}-${index}`
                }
              >
                <td>{firstRecord + index}</td>

                <td>{getCategoryName(category) || "-"}</td>

                <td>{getSubcategory(category) || "-"}</td>

                <td>{getDepartment(category, departments)}</td>

                <td>{category?.description || "-"}</td>

                <td>
                  <span
                    className={`module-status module-status-${getStatus(
                      category
                    ).toLowerCase()}`}
                  >
                    {getStatus(category)}
                  </span>
                </td>

                <td>
                  <div className="list-category-actions">
                    <button
                      type="button"
                      className="list-category-view-button"
                      onClick={() => onView(category)}
                    >
                      <Eye size={14} />
                      View
                    </button>

                    <button
                      type="button"
                      className="list-category-edit-button"
                      onClick={() => onEdit(category)}
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="list-category-delete-button"
                      onClick={() => onDelete(category)}
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="module-empty">
                No category records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}