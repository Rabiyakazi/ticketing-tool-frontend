
"use client";

import { X } from "lucide-react";

export default function ModuleEditModal({
  editingModule,
  formData,
  setFormData,
  onClose,
  onSubmit,
}) {
  if (!editingModule) return null;

  return (
    <div
      className="status-modal-overlay"
      onClick={onClose}
    >
      <div
        className="status-modal status-edit-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="status-modal-header">
          <div>
            <h2>Edit Module</h2>
            <p>Update the module information below.</p>
          </div>

          <button
            type="button"
            className="status-modal-close"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="status-edit-form">
          <div className="module-form-grid">
            <div className="module-form-group">
              <label className="module-label">
                Module Name <span className="module-required">*</span>
              </label>

              <input
                type="text"
                className="module-input"
                value={formData.moduleName}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    moduleName: event.target.value,
                  })
                }
                placeholder="Enter module name"
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label">
                Status <span className="module-required">*</span>
              </label>

              <select
                className="module-select"
                value={formData.status}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    status: event.target.value,
                  })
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
              Update Module
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
