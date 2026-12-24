"use client";

import { X } from "lucide-react";

export default function RoleEditModal({
  editingRole,
  roleName,
  setRoleName,
  description,
  setDescription,
  permissions,
  modules,
  permissionKeys,
  onPermissionChange,
  onSelectAll,
  onClose,
  onSubmit,
  saving,
}) {
  if (!editingRole) return null;

  return (
    <div
      className="list-role-modal-overlay"
      onClick={onClose}
    >
      <div
        className="list-role-edit-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="list-role-modal-header">
          <div>
            <h2>Edit Role</h2>
            <p>Update role details and module permissions.</p>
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

        <form
          className="list-role-edit-form"
          onSubmit={onSubmit}
        >
          <div className="list-role-edit-form-fields">
            <div className="module-form-group">
              <label className="module-label">
                Role Name <span className="module-required">*</span>
              </label>

              <input
                className="module-input"
                type="text"
                value={roleName}
                onChange={(event) => setRoleName(event.target.value)}
                placeholder="Enter role name"
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label">Description</label>

              <textarea
                className="module-textarea"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Enter role description"
                rows={3}
              />
            </div>
          </div>

          <div className="list-role-edit-permissions">
            <div className="list-role-edit-permissions-heading">
              <h3>Module Permissions</h3>
              <p>
                Choose the actions this role is allowed to perform.
              </p>
            </div>

            <div className="list-role-edit-permission-wrapper">
              <table className="list-role-permission-table">
                <thead>
                  <tr>
                    <th>Module</th>
                    <th>All</th>
                    <th>Create</th>
                    <th>Read</th>
                    <th>Update</th>
                    <th>Delete</th>
                  </tr>
                </thead>

                <tbody>
                  {modules.map((module) => {
                    const allSelected = permissionKeys.every(
                      (key) => permissions[module]?.[key]
                    );

                    return (
                      <tr key={module}>
                        <td>{module}</td>

                        <td>
                          <input
                            type="checkbox"
                            checked={allSelected}
                            onChange={(event) =>
                              onSelectAll(module, event.target.checked)
                            }
                            aria-label={`All permissions for ${module}`}
                          />
                        </td>

                        {permissionKeys.map((key) => (
                          <td key={key}>
                            <input
                              type="checkbox"
                              checked={!!permissions[module]?.[key]}
                              onChange={() =>
                                onPermissionChange(module, key)
                              }
                              aria-label={`${key} permission for ${module}`}
                            />
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="list-role-edit-form-footer">
            <button
              type="button"
              className="module-btn module-btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="module-btn module-btn-primary"
              disabled={saving}
            >
              {saving ? "Saving..." : "Update Role"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}