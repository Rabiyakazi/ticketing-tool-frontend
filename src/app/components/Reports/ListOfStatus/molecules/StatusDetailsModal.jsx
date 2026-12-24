
"use client";

import { X } from "lucide-react";

export default function StatusDetailsModal({
  status,
  onClose,
  getStatusName,
  getColorLabel,
  getCanBeClosed,
}) {
  if (!status) return null;

  const colorLabel = getColorLabel(status);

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
            <h2>Status Details</h2>
            <p>View the saved status information.</p>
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
            <span className="module-detail-label">Status Name</span>
            <span className="module-detail-value">
              {getStatusName(status)}
            </span>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Color Label</span>
            <span className="module-detail-value">
              <span className="list-priority-color-cell">
                {colorLabel !== "-" && (
                  <span
                    className="list-priority-color-dot"
                    style={{ backgroundColor: colorLabel }}
                  />
                )}
                {colorLabel}
              </span>
            </span>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Can Be Closed?</span>
            <span className="module-detail-value">
              {getCanBeClosed(status)}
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
