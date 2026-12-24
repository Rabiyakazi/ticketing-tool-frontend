
"use client";

import { Eye, Trash2, Pencil, GitBranch } from "lucide-react";

export default function BranchTable({
  currentBranches,
  currentPage,
  itemsPerPage,
  getBranchCode,
  getBranchName,
  getState,
  getCity,
  getCountry,
  getStatus,
  handleView,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="module-table-wrapper">
      <table className="module-table list-branch-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Branch Code</th>
            <th>Branch Name</th>
            <th>State</th>
            <th>City</th>
            <th>Country</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {currentBranches.length > 0 ? (
            currentBranches.map((branch, index) => (
              <tr key={branch.id || branch.branchId || index}>
                <td>
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </td>
                <td>{getBranchCode(branch) || "—"}</td>
                <td className="list-branch-name">
                  {getBranchName(branch) || "—"}
                </td>
                <td>{getState(branch) || "—"}</td>
                <td>{getCity(branch) || "—"}</td>
                <td>{getCountry(branch) || "—"}</td>
                <td>
                  <span
                    className={`module-status ${
                      String(getStatus(branch)).toLowerCase() === "active"
                        ? "module-status-active"
                        : "module-status-inactive"
                    }`}
                  >
                    {getStatus(branch) || "—"}
                  </span>
                </td>
                <td>
                  <div className="list-branch-actions">
                    <button
                      type="button"
                      className="list-branch-view-button"
                      onClick={() => handleView(branch)}
                      title="View branch"
                    >
                      <Eye size={15} />
                      View
                    </button>

                    <button
                      type="button"
                      className="list-branch-edit-button"
                      onClick={() => handleEdit(branch)}
                      title="Edit branch"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="list-branch-delete-button"
                      onClick={() => handleDelete(branch)}
                      title="Delete branch"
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
              <td colSpan="8">
                <div className="module-empty">
                  <GitBranch size={28} />
                  <span>No branches found.</span>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
