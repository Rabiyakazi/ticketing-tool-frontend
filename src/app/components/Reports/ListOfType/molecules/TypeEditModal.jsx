"use client";

import { X } from "lucide-react";

export default function TypeEditModal({
  editingType,
  formData,
  setFormData,
  onClose,
  onSubmit,
}) {
  if (!editingType) return null;

  return (
    <div className="status-modal-overlay" onClick={onClose}>
      <div
        className="status-modal status-edit-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="status-modal-header">
          <div>
            <h3>Edit Type</h3>
            <p>Update the type information below.</p>
          </div>

          <button
            type="button"
            className="status-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form className="status-edit-form" onSubmit={onSubmit}>
          <div className="module-form-grid">
            <div className="module-form-group">
              <label className="module-label">
                Type Name <span>*</span>
              </label>

              <input
                type="text"
                className="module-input"
                placeholder="Enter type name"
                value={formData.typeName}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    typeName: event.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label">
                Status <span>*</span>
              </label>

              <select
                className="module-select"
                value={formData.status}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    status: event.target.value,
                  }))
                }
                required
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="status-modal-footer status-edit-footer">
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
              Update Type
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}