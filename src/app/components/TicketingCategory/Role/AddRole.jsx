
"use client";

import { useState } from "react";

const STORAGE_KEY = "cyradesk_roles";

const modules = [
  "Dashboard",
  "Tickets",
  "Users",
  "Settings",
  "Department",
  "Branch",
  "Designation",
  "Role",
  "Module",
  "Category",
  "Priority",
  "Status",
  "Type",
  "Group",
  "Impact",
  "Approvals",
];

const permissionTypes = ["create", "read", "update", "delete"];

const createEmptyPermissions = () =>
  Object.fromEntries(
    modules.map((module) => [
      module,
      {
        create: false,
        read: false,
        update: false,
        delete: false,
      },
    ])
  );

export default function AddRole() {
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState(createEmptyPermissions);

  const handlePermissionChange = (module, permission) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [permission]: !prev[module][permission],
      },
    }));
  };

  const handleSelectAll = (module, checked) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        create: checked,
        read: checked,
        update: checked,
        delete: checked,
      },
    }));
  };

  const handleReset = () => {
    setRoleName("");
    setDescription("");
    setPermissions(createEmptyPermissions());
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      const existingRoles = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const newRole = {
        id: Date.now(),
        roleName: roleName.trim(),
        description: description.trim(),
        permissions,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...existingRoles, newRole])
      );

      alert("Role saved successfully!");
      handleReset();
    } catch (error) {
      console.error("Error saving role:", error);
      alert("Unable to save role. Please try again.");
    }
  };

  return (
    <section className="module-container">
      <header className="module-page-header">
        <h1>Add Role</h1>
        <p>
          Create and manage role information in your ticketing workspace.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="module-card add-role-card">
        <div className="module-card-header">
          <h2>Role Information</h2>
          <p>Enter the role details and configure its permissions.</p>
        </div>

        <div className="add-role-basic-details">
          <div className="module-form-group">
            <label className="module-label" htmlFor="roleName">
              Role Name <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="roleName"
              type="text"
              placeholder="e.g. Support Manager"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="description">
              Description
            </label>
            <textarea
              className="module-textarea"
              id="description"
              placeholder="Describe the responsibilities of this role..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="add-role-permission-header">
          <div>
            <h3>Permissions</h3>
            <p>Select the actions this role is allowed to perform.</p>
          </div>
        </div>

        <div className="add-role-table-wrapper">
          <table className="module-table add-role-permission-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Create</th>
                <th>Read</th>
                <th>Update</th>
                <th>Delete</th>
                <th>All</th>
              </tr>
            </thead>

            <tbody>
              {modules.map((module) => {
                const allSelected = permissionTypes.every(
                  (permission) => permissions[module][permission]
                );

                return (
                  <tr key={module}>
                    <td className="add-role-module-name">{module}</td>

                    {permissionTypes.map((permission) => (
                      <td key={permission}>
                        <input
                          type="checkbox"
                          aria-label={`${permission} permission for ${module}`}
                          checked={permissions[module][permission]}
                          onChange={() =>
                            handlePermissionChange(module, permission)
                          }
                        />
                      </td>
                    ))}

                    <td>
                      <input
                        type="checkbox"
                        aria-label={`Select all permissions for ${module}`}
                        checked={allSelected}
                        onChange={(e) =>
                          handleSelectAll(module, e.target.checked)
                        }
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="module-actions">
          <button
            type="button"
            className="module-btn module-btn-secondary"
            onClick={handleReset}
          >
            Reset
          </button>

          <button
            type="submit"
            className="module-btn module-btn-primary"
          >
            Save Role
          </button>
        </div>
      </form>
    </section>
  );
}
