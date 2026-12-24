"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function GroupTable({
  paginatedGroups,
  currentPage,
  pageSize,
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
            <th>Group Name</th>
            <th>Members</th>
            <th>Email Id</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {paginatedGroups.length > 0 ? (
            paginatedGroups.map((group, index) => (
              <tr key={String(group.rowId)}>
                <td>{(currentPage - 1) * pageSize + index + 1}</td>

                <td className="module-name-cell">
                  {group.groupName}
                </td>

                <td>
                  {group.members.length}
                  {group.members.length === 1 ? " Member" : " Members"}
                </td>

                <td>{group.emails}</td>

                <td>
                  <span
                    className={`module-status ${
                      group.displayStatus.toLowerCase() === "active"
                        ? "module-status-active"
                        : "module-status-inactive"
                    }`}
                  >
                    {group.displayStatus}
                  </span>
                </td>

                <td>
                  <div className="list-priority-actions">
                    <button
                      type="button"
                      className="list-priority-view-button"
                      onClick={() => handleView(group)}
                      title="View group"
                    >
                      <Eye size={16} />
                      View
                    </button>

                    <button
                      type="button"
                      className="list-priority-edit-button"
                      onClick={() => handleEdit(group)}
                      title="Edit group"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="list-priority-delete-button"
                      onClick={() => handleDelete(group)}
                      title="Delete group"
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
              <td colSpan="6" className="module-empty-state">
                No groups found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}