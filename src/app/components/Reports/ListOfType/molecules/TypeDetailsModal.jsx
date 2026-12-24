"use client";

import { X } from "lucide-react";

export default function TypeDetailsModal({
  selectedType,
  getTypeName,
  getStatus,
  onClose,
}) {
  if (!selectedType) return null;

  return (
    <div className="status-modal-overlay" onClick={onClose}>
      <div
        className="status-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="status-modal-header">
          <div>
            <h3>Type Details</h3>
            <p>View the saved type information.</p>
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

        <div className="status-details-grid">
          <div className="module-detail-item">
            <span className="module-detail-label">Type Name</span>
            <strong className="module-detail-value">
              {getTypeName(selectedType)}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Status</span>
            <strong className="module-detail-value">
              {getStatus(selectedType)}
            </strong>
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