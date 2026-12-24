
"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function DesignationTable({
  designations,
  currentPage,
  itemsPerPage,
  getTitle,
  getLevel,
  getDepartment,
  getDescription,
  getStatus,
  handleView,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="module-table-wrapper">
      <table className="module-table list-designation-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Designation Title</th>
            <th>Level</th>
            <th>Associated Department</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {designations.length > 0 ? (
            designations.map((item, index) => (
              <tr key={item.id || item.designationId || index}>
                <td>
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </td>

                <td className="list-designation-name">
                  {getTitle(item) || "—"}
                </td>

                <td>{getLevel(item) || "—"}</td>

                <td>{getDepartment(item) || "—"}</td>

                <td className="list-designation-description">
                  <span title={getDescription(item)}>
                    {getDescription(item) || "—"}
                  </span>
                </td>

                <td>
                  <span
                    className={`list-designation-status ${
                      String(getStatus(item)).toLowerCase() === "active"
                        ? "list-designation-active"
                        : "list-designation-inactive"
                    }`}
                  >
                    {getStatus(item) || "—"}
                  </span>
                </td>

                <td>
                  <div className="list-designation-actions">
                    <button
                      type="button"
                      className="list-designation-view-button"
                      onClick={() => handleView(item)}
                      title="View designation"
                    >
                      <Eye size={15} />
                      View
                    </button>

                    <button
                      type="button"
                      className="list-designation-edit-button"
                      onClick={() => handleEdit(item)}
                      title="Edit designation"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="list-designation-delete-button"
                      onClick={() => handleDelete(item)}
                      title="Delete designation"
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
              <td colSpan="7" className="list-designation-empty">
                No designations found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
