
"use client";

import { X } from "lucide-react";

export default function BranchDetailsModal({
  branch,
  onClose,
  getBranchCode,
  getBranchName,
  getState,
  getCity,
  getCountry,
  getStatus,
}) {
  if (!branch) return null;

  return (
    <div
      className="pending-approval-modal-overlay"
      onClick={onClose}
    >
      <div
        className="pending-approval-modal list-branch-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pending-approval-modal-header">
          <div>
            <h2>Branch Details</h2>
            <p>View branch information</p>
          </div>

          <button
            type="button"
            className="pending-approval-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <div className="module-details-grid list-branch-details">
          <div className="module-detail-item">
            <span className="module-detail-label">Branch Code</span>
            <strong className="module-detail-value">
              {getBranchCode(branch) || "—"}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Branch Name</span>
            <strong className="module-detail-value">
              {getBranchName(branch) || "—"}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">State</span>
            <strong className="module-detail-value">
              {getState(branch) || "—"}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">City</span>
            <strong className="module-detail-value">
              {getCity(branch) || "—"}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Country</span>
            <strong className="module-detail-value">
              {getCountry(branch) || "—"}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Status</span>
            <strong className="module-detail-value">
              {getStatus(branch) || "—"}
            </strong>
          </div>

          <div className="module-detail-item list-branch-detail-full">
            <span className="module-detail-label">Address</span>
            <strong className="module-detail-value">
              {branch.address || "—"}
            </strong>
          </div>
        </div>

        <div className="pending-approval-modal-actions">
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
