
"use client";

import { X } from "lucide-react";

export default function PriorityDetailsModal({
  priority,
  onClose,
  getPriorityName,
  getResponseTime,
  getResolutionTime,
  getColorLabel,
  getDescription,
  getStatus,
}) {
  if (!priority) return null;

  return (
    <div
      className="priority-modal-overlay"
      onClick={onClose}
    >
      <div
        className="priority-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="priority-modal-header">
          <h2>Priority Details</h2>

          <button
            type="button"
            className="priority-modal-close"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="priority-details-grid">
          <div className="module-detail-item">
            <span className="module-detail-label">Priority Name</span>
            <span className="module-detail-value">
              {getPriorityName(priority)}
            </span>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Response Time</span>
            <span className="module-detail-value">
              {getResponseTime(priority)}
            </span>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Resolution Time</span>
            <span className="module-detail-value">
              {getResolutionTime(priority)}
            </span>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Color Label</span>
            <span className="module-detail-value">
              {getColorLabel(priority)}
            </span>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Status</span>
            <span className="module-detail-value">
              {getStatus(priority)}
            </span>
          </div>

          <div className="module-detail-item priority-detail-full">
            <span className="module-detail-label">Description</span>
            <span className="module-detail-value">
              {getDescription(priority)}
            </span>
          </div>
        </div>

        <div className="priority-modal-footer">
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
