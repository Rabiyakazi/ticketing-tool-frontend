"use client";

import { X } from "lucide-react";

export default function RoleDetailsModal({
  selectedRole,
  getRoleName,
  getDescription,
  getPermissionRows,
  permissionKeys,
  isAllowed,
  onClose,
}) {
  if (!selectedRole) return null;

  const permissionRows = getPermissionRows(selectedRole);

  return (
    <div
      className="list-role-modal-overlay"
      onClick={onClose}
    >
      <div
        className="list-role-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="list-role-modal-header">
          <div>
            <h2>Role Details</h2>
            <p>Role information and permission details</p>
          </div>

          <button
            type="button"
            className="list-role-close-button"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="list-role-info">
          <div className="list-role-detail-item">
            <span>Role Name</span>
            <strong>{getRoleName(selectedRole) || "—"}</strong>
          </div>

          <div className="list-role-detail-item">
            <span>Description</span>
            <strong>{getDescription(selectedRole) || "—"}</strong>
          </div>
        </div>

        <div className="list-role-permission-section">
          <h3>Permission Details</h3>

          {permissionRows.length > 0 ? (
            <div className="list-role-permission-wrapper">
              <table className="list-role-permission-table">
                <thead>
                  <tr>
                    <th>Module</th>
                    <th>Create</th>
                    <th>Read</th>
                    <th>Update</th>
                    <th>Delete</th>
                  </tr>
                </thead>

                <tbody>
                  {permissionRows.map((row, index) => (
                    <tr key={`${row.module}-${index}`}>
                      <td>{row.module}</td>

                      {permissionKeys.map((key) => (
                        <td key={key}>
                          <span
                            className={
                              isAllowed(row.values, key)
                                ? "list-role-allowed"
                                : "list-role-not-allowed"
                            }
                          >
                            {isAllowed(row.values, key) ? "Yes" : "No"}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="list-role-no-permissions">
              No permission details available.
            </p>
          )}
        </div>

        <div className="list-role-modal-footer">
          <button
            type="button"
            className="module-btn module-btn-primary"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}