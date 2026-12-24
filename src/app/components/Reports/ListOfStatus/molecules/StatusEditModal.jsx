
"use client";

import { X } from "lucide-react";

export default function StatusEditModal({
  editingStatus,
  formData,
  setFormData,
  onClose,
  onSubmit,
}) {
  if (!editingStatus) return null;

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
            <h2>Edit Status</h2>
            <p>Update the status information below.</p>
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
                Status Name <span className="module-required">*</span>
              </label>

              <input
                type="text"
                className="module-input"
                value={formData.statusName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    statusName: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label">Can Be Closed?</label>

              <select
                className="module-select"
                value={formData.canBeClosed}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    canBeClosed: e.target.value,
                  })
                }
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            <div className="module-form-group">
              <label className="module-label">Color Label</label>

              <div className="status-color-input-wrap">
                <input
                  type="color"
                  className="status-color-input"
                  value={formData.colorLabel}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      colorLabel: e.target.value,
                    })
                  }
                />

                <span>{formData.colorLabel}</span>
              </div>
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
              Update Status
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
