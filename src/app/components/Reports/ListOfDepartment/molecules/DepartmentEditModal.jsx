
"use client";

import { X } from "lucide-react";

export default function DepartmentEditModal({
  editingDepartment,
  editForm,
  handleEditChange,
  handleUpdate,
  onClose,
}) {
  if (!editingDepartment) return null;

  return (
    <div
      className="pending-approval-modal-overlay"
      onClick={onClose}
    >
      <div
        className="pending-approval-modal list-department-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pending-approval-modal-header">
          <div>
            <h2>Edit Department</h2>
            <p>Update the department information below.</p>
          </div>

          <button
            type="button"
            className="pending-approval-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleUpdate}>
          <div className="module-form-grid list-department-edit-grid">
            <div className="module-form-group">
              <label className="module-label" htmlFor="editDepartmentName">
                Department Name <span className="module-required">*</span>
              </label>
              <input
                className="module-input"
                id="editDepartmentName"
                name="departmentName"
                type="text"
                placeholder="e.g. Human Resources (HR)"
                value={editForm.departmentName}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label" htmlFor="editDepartmentCode">
                Department Code <span className="module-required">*</span>
              </label>
              <input
                className="module-input"
                id="editDepartmentCode"
                name="departmentCode"
                type="text"
                placeholder="e.g. HR001"
                value={editForm.departmentCode}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label" htmlFor="editDepartmentEmail">
                Department Email <span className="module-required">*</span>
              </label>
              <input
                className="module-input"
                id="editDepartmentEmail"
                name="departmentEmail"
                type="email"
                placeholder="e.g. hr@company.com"
                value={editForm.departmentEmail}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label" htmlFor="editContactNo">
                Contact No <span className="module-required">*</span>
              </label>
              <input
                className="module-input"
                id="editContactNo"
                name="contactNo"
                type="tel"
                placeholder="e.g. +91 98765 43210"
                value={editForm.contactNo}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group list-department-edit-full">
              <label className="module-label" htmlFor="editDescription">
                Description
              </label>
              <textarea
                className="module-textarea"
                id="editDescription"
                name="description"
                placeholder="Describe the department's responsibilities..."
                rows={4}
                value={editForm.description}
                onChange={handleEditChange}
              />
            </div>

            <div className="module-form-group">
              <label className="module-label" htmlFor="editStatus">
                Status
              </label>
              <select
                className="module-select"
                id="editStatus"
                name="status"
                value={editForm.status}
                onChange={handleEditChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="pending-approval-modal-actions">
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
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
