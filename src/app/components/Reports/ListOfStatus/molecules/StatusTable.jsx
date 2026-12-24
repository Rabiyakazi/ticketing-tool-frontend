
"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function StatusTable({
  currentStatuses,
  currentPage,
  pageSize,
  getStatusName,
  getColorLabel,
  getCanBeClosed,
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
            <th>Status Name</th>
            <th>Color Label</th>
            <th>Can Be Closed?</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {currentStatuses.length > 0 ? (
            currentStatuses.map((status, index) => {
              const actualIndex = (currentPage - 1) * pageSize + index;
              const colorLabel = getColorLabel(status);

              return (
                <tr key={status.id || status.statusId || actualIndex}>
                  <td>{actualIndex + 1}</td>

                  <td className="status-name-cell">
                    {getStatusName(status)}
                  </td>

                  <td>
                    <span className="list-priority-color-cell">
                      {colorLabel !== "-" && (
                        <span
                          className="list-priority-color-dot"
                          style={{ backgroundColor: colorLabel }}
                        />
                      )}
                      {colorLabel}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`status-closed-badge ${
                        getCanBeClosed(status) === "Yes"
                          ? "status-closed-yes"
                          : getCanBeClosed(status) === "No"
                          ? "status-closed-no"
                          : "status-closed-unknown"
                      }`}
                    >
                      {getCanBeClosed(status)}
                    </span>
                  </td>

                  <td>
                    <div className="list-priority-actions">
                      <button
                        type="button"
                        className="list-priority-view-button"
                        onClick={() => handleView(status)}
                      >
                        <Eye size={15} />
                        View
                      </button>

                      <button
                        type="button"
                        className="list-priority-edit-button"
                        onClick={() => handleEdit(status, actualIndex)}
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        className="list-priority-delete-button"
                        onClick={() => handleDelete(status)}
                      >
                        <Trash2 size={15} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="5" className="module-empty">
                No status records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
