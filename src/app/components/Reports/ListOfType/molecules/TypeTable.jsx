"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function TypeTable({
  currentTypes,
  currentPage,
  pageSize,
  getTypeName,
  getStatus,
  handleView,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="module-table-wrapper">
      <table className="module-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Type Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {currentTypes.length > 0 ? (
            currentTypes.map((type, index) => (
              <tr key={type.id || type.typeId || index}>
                <td>{(currentPage - 1) * pageSize + index + 1}</td>

                <td className="module-name-cell">
                  {getTypeName(type)}
                </td>

                <td>
                  <span
                    className={`module-status ${
                      String(getStatus(type)).toLowerCase() === "active"
                        ? "module-status-active"
                        : "module-status-inactive"
                    }`}
                  >
                    {getStatus(type)}
                  </span>
                </td>

                <td>
                  <div className="list-priority-actions">
                    <button
                      type="button"
                      className="list-priority-view-button"
                      onClick={() => handleView(type)}
                      title="View type"
                    >
                      <Eye size={16} />
                      View
                    </button>

                    <button
                      type="button"
                      className="list-priority-edit-button"
                      onClick={() => handleEdit(type, (currentPage - 1) * pageSize + index)}
                      title="Edit type"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="list-priority-delete-button"
                      onClick={() => handleDelete(type)}
                      title="Delete type"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="module-empty-state">
                No types found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}