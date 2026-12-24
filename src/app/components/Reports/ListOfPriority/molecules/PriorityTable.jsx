
"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function PriorityTable({
  currentPriorities,
  currentPage,
  pageSize,
  getPriorityName,
  getResponseTime,
  getResolutionTime,
  getColorLabel,
  getDescription,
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
            <th>Priority Name</th>
            <th>Response Time</th>
            <th>Resolution Time</th>
            <th>Color Label</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {currentPriorities.length > 0 ? (
            currentPriorities.map((priority, index) => {
              const actualIndex = (currentPage - 1) * pageSize + index;
              const colorLabel = getColorLabel(priority);

              return (
                <tr key={actualIndex}>
                  <td>{actualIndex + 1}</td>
                  <td>{getPriorityName(priority)}</td>
                  <td>{getResponseTime(priority)}</td>
                  <td>{getResolutionTime(priority)}</td>

                  <td>
                    <span className="list-priority-color-cell">
                      <span
                        className="list-priority-color-dot"
                        style={{
                          backgroundColor: /^#[0-9A-Fa-f]{6}$/.test(colorLabel)
                            ? colorLabel
                            : "#2563eb",
                        }}
                      />
                      {colorLabel}
                    </span>
                  </td>

                  <td>{getDescription(priority)}</td>

                  <td>
                    <span
                      className={`module-status ${
                        getStatus(priority).toLowerCase() === "active"
                          ? "module-status-active"
                          : "module-status-inactive"
                      }`}
                    >
                      {getStatus(priority)}
                    </span>
                  </td>

                  <td>
                    <div className="list-priority-actions">
                      <button
                        type="button"
                        className="list-priority-view-button"
                        onClick={() => handleView(priority)}
                        title="View"
                      >
                        <Eye size={15} />
                        View
                      </button>

                      <button
                        type="button"
                        className="list-priority-edit-button"
                        onClick={() => handleEdit(priority, actualIndex)}
                        title="Edit"
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        className="list-priority-delete-button"
                        onClick={() => handleDelete(priority, actualIndex)}
                        title="Delete"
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
              <td colSpan="8" className="module-empty">
                No priorities found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
