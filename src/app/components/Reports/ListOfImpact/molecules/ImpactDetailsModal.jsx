"use client";

import { X } from "lucide-react";

export default function ImpactDetailsModal({
  selectedImpact,
  getImpactName,
  getStatus,
  onClose,
}) {
  if (!selectedImpact) return null;

  return (
    <div className="status-modal-overlay" onClick={onClose}>
      <div
        className="status-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="status-modal-header">
          <div>
            <h3>Impact Details</h3>
            <p>View impact information.</p>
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
            <span className="module-detail-label">Impact Name</span>

            <strong className="module-detail-value">
              {getImpactName(selectedImpact)}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Status</span>

            <strong className="module-detail-value">
              {getStatus(selectedImpact)}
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