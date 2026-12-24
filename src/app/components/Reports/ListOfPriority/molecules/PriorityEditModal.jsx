
"use client";

import { X } from "lucide-react";

export default function PriorityEditModal({
  editingPriority,
  formData,
  setFormData,
  onClose,
  onSubmit,
}) {
  if (!editingPriority) return null;

  return (
    <div
      className="priority-modal-overlay"
      onClick={onClose}
    >
      <div
        className="priority-modal priority-edit-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="priority-modal-header">
          <h2>Edit Priority</h2>

          <button
            type="button"
            className="priority-modal-close"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="priority-edit-form">
          <div className="module-form-grid">
            <div className="module-form-group">
              <label className="module-label">
                Priority Name <span className="module-required">*</span>
              </label>

              <input
                className="module-input"
                type="text"
                value={formData.priorityName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    priorityName: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label">Response Time</label>

              <input
                className="module-input"
                type="text"
                value={formData.responseTime}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    responseTime: e.target.value,
                  })
                }
              />
            </div>

            <div className="module-form-group">
              <label className="module-label">Resolution Time</label>

              <input
                className="module-input"
                type="text"
                value={formData.resolutionTime}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    resolutionTime: e.target.value,
                  })
                }
              />
            </div>

            <div className="module-form-group">
              <label className="module-label">Color Label</label>

              <div className="priority-color-input-wrap">
                <input
                  type="color"
                  className="priority-color-input"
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

            <div className="module-form-group">
              <label className="module-label">Status</label>

              <select
                className="module-select"
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value,
                  })
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="module-form-group priority-form-full">
              <label className="module-label">Description</label>

              <textarea
                className="module-textarea"
                rows="3"
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <div className="priority-modal-footer priority-edit-actions">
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
              Update Priority
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
