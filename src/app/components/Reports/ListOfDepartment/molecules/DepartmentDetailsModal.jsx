
"use client";

import { X } from "lucide-react";

export default function DepartmentDetailsModal({
  department,
  onClose,
  getDepartmentName,
  getDepartmentCode,
  getDepartmentEmail,
  getDepartmentContact,
  getDepartmentStatus,
}) {
  if (!department) return null;

  return (
    <div
      className="pending-approval-modal-overlay"
      onClick={onClose}
    >
      <div
        className="pending-approval-modal list-department-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pending-approval-modal-header">
          <div>
            <h2>Department Details</h2>
            <p>View department information</p>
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

        <div className="module-details-grid list-department-details">
          <div className="module-detail-item">
            <span className="module-detail-label">Department Name</span>
            <strong className="module-detail-value">
              {getDepartmentName(department) || "—"}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Department Code</span>
            <strong className="module-detail-value">
              {getDepartmentCode(department) || "—"}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Department Email</span>
            <strong className="module-detail-value">
              {getDepartmentEmail(department) || "—"}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Contact No</span>
            <strong className="module-detail-value">
              {getDepartmentContact(department) || "—"}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Status</span>
            <strong className="module-detail-value">
              {getDepartmentStatus(department) || "—"}
            </strong>
          </div>

          <div className="module-detail-item list-department-detail-full">
            <span className="module-detail-label">Description</span>
            <strong className="module-detail-value">
              {department.description || "—"}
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
