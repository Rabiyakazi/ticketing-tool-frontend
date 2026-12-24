
"use client";

import { X } from "lucide-react";

export default function ModuleDetailsModal({
  module,
  onClose,
  getModuleName,
  getStatus,
}) {
  if (!module) return null;

  return (
    <div
      className="status-modal-overlay"
      onClick={onClose}
    >
      <div
        className="status-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="status-modal-header">
          <div>
            <h2>Module Details</h2>
            <p>View the saved module information.</p>
          </div>

          <button
            type="button"
            className="status-modal-close"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="status-details-grid">
          <div className="module-detail-item">
            <span className="module-detail-label">Module Name</span>
            <span className="module-detail-value">
              {getModuleName(module)}
            </span>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Status</span>
            <span className="module-detail-value">
              {getStatus(module)}
            </span>
          </div>
        </div>

        <div className="status-modal-footer">
          <button
            type="button"
            className="module-btn module-btn-secondary"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
