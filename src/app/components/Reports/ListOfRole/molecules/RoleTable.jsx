"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function RoleTable({
  currentRoles,
  currentPage,
  itemsPerPage,
  getRoleName,
  getDescription,
  getPermissionSummary,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="module-table-wrapper">
      <table className="module-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Role Name</th>
            <th>Description</th>
            <th>Permission Summary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {currentRoles.length > 0 ? (
            currentRoles.map((role, index) => (
              <tr key={role.id || role.roleId || index}>
                <td>
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </td>

                <td className="list-role-name">
                  {getRoleName(role) || "—"}
                </td>

                <td className="list-role-description">
                  {getDescription(role) || "—"}
                </td>

                <td>
                  <span className="list-role-permission-badge">
                    {getPermissionSummary(role)}
                  </span>
                </td>

                <td>
                  <div className="list-designation-actions">
                    <button
                      type="button"
                      className="list-designation-view-button"
                      onClick={() => onView(role)}
                    >
                      <Eye size={15} />
                      View
                    </button>

                    <button
                      type="button"
                      className="list-designation-edit-button"
                      onClick={() => onEdit(role)}
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="list-designation-delete-button"
                      onClick={() => onDelete(role)}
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
              <td colSpan="5" className="module-empty">
                No roles found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}