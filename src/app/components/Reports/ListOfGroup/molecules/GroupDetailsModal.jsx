"use client";

import { X } from "lucide-react";

export default function GroupDetailsModal({
  selectedGroup,
  onClose,
}) {
  if (!selectedGroup) return null;

  return (
    <div className="status-modal-overlay" onClick={onClose}>
      <div
        className="status-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="status-modal-header">
          <div>
            <h3>Group Details</h3>
            <p>View group information and assigned members.</p>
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
            <span className="module-detail-label">Group Name</span>
            <strong className="module-detail-value">
              {selectedGroup.groupName}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Status</span>
            <strong className="module-detail-value">
              {selectedGroup.displayStatus}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Email Id</span>
            <strong className="module-detail-value">
              {selectedGroup.emails}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Assigned Members</span>
            <strong className="module-detail-value">
              {selectedGroup.members.length}{" "}
              {selectedGroup.members.length === 1 ? "Member" : "Members"}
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