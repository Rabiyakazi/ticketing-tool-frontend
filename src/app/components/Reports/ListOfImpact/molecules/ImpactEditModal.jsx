"use client";

import { X } from "lucide-react";

export default function ImpactEditModal({
  editingImpact,
  formData,
  setFormData,
  onClose,
  onSubmit,
}) {
  if (!editingImpact) return null;

  return (
    <div className="status-modal-overlay" onClick={onClose}>
      <div
        className="status-modal status-edit-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="status-modal-header">
          <div>
            <h3>Edit Impact</h3>
            <p>Update the impact information below.</p>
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
                Impact Name <span>*</span>
              </label>

              <input
                type="text"
                className="module-input"
                placeholder="Enter impact name"
                value={formData.impactName}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    impactName: event.target.value,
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
              Update Impact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}