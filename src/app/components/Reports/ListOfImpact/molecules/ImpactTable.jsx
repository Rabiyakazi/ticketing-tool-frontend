"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function ImpactTable({
  paginatedImpacts,
  currentPage,
  pageSize,
  getImpactName,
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
            <th>Impact Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {paginatedImpacts.length > 0 ? (
            paginatedImpacts.map((impact, index) => {
              const status = getStatus(impact);

              return (
                <tr key={impact.id || impact.impactId || index}>
                  <td>{(currentPage - 1) * pageSize + index + 1}</td>

                  <td className="module-name-cell">
                    {getImpactName(impact)}
                  </td>

                  <td>
                    <span
                      className={`module-status ${
                        status.toLowerCase() === "active"
                          ? "module-status-active"
                          : "module-status-inactive"
                      }`}
                    >
                      {status}
                    </span>
                  </td>

                  <td>
                    <div className="list-priority-actions">
                      <button
                        type="button"
                        className="list-priority-view-button"
                        onClick={() => handleView(impact)}
                        title="View impact"
                      >
                        <Eye size={16} />
                        View
                      </button>

                      <button
                        type="button"
                        className="list-priority-edit-button"
                        onClick={() =>
                          handleEdit(
                            impact,
                            (currentPage - 1) * pageSize + index
                          )
                        }
                        title="Edit impact"
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        className="list-priority-delete-button"
                        onClick={() => handleDelete(impact)}
                        title="Delete impact"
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
              <td colSpan="4" className="module-empty-state">
                No impacts found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}