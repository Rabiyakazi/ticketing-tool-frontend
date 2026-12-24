
"use client";

import { X } from "lucide-react";

export default function DesignationEditModal({
  editingDesignation,
  editForm,
  editDepartmentOptions,
  handleEditChange,
  handleEditSubmit,
  closeEditModal,
}) {
  if (!editingDesignation) return null;

  return (
    <div
      className="list-designation-modal-overlay"
      onClick={closeEditModal}
    >
      <div
        className="list-designation-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="list-designation-modal-header">
          <div>
            <h2>Edit Designation</h2>
            <p>Update the designation information below.</p>
          </div>

          <button
            type="button"
            className="list-designation-close"
            onClick={closeEditModal}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleEditSubmit}>
          <div className="list-designation-edit-grid">
            <div className="list-designation-form-group">
              <label htmlFor="editDesignationName">
                Designation Name <span>*</span>
              </label>

              <input
                id="editDesignationName"
                name="designationName"
                type="text"
                placeholder="e.g. Software Engineer"
                value={editForm.designationName}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="list-designation-form-group">
              <label htmlFor="editDesignationLevel">
                Level <span>*</span>
              </label>

              <input
                id="editDesignationLevel"
                name="level"
                type="text"
                placeholder="e.g. Level 1 / Senior"
                value={editForm.level}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="list-designation-form-group">
              <label htmlFor="editDesignationDepartment">
                Department <span>*</span>
              </label>

              <select
                id="editDesignationDepartment"
                name="department"
                value={editForm.department}
                onChange={handleEditChange}
                required
              >
                <option value="">-- Select Department --</option>

                {editDepartmentOptions.map((department) => (
                  <option
                    key={department.id || department.departmentId}
                    value={
                      department.id || department.departmentId
                    }
                  >
                    {department.departmentName ||
                      department.name ||
                      department.department}
                  </option>
                ))}
              </select>

              {editDepartmentOptions.length === 0 && (
                <small>
                  No active departments found. Please add a department first.
                </small>
              )}
            </div>

            <div className="list-designation-form-group">
              <label htmlFor="editDesignationStatus">
                Status
              </label>

              <select
                id="editDesignationStatus"
                name="status"
                value={editForm.status}
                onChange={handleEditChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="list-designation-form-group list-designation-full">
              <label htmlFor="editDesignationDescription">
                Description
              </label>

              <textarea
                id="editDesignationDescription"
                name="description"
                rows={4}
                placeholder="Describe the responsibilities of this designation..."
                value={editForm.description}
                onChange={handleEditChange}
              />
            </div>
          </div>

          <div className="list-designation-modal-footer">
            <button
              type="button"
              className="list-designation-cancel"
              onClick={closeEditModal}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="list-designation-save"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
