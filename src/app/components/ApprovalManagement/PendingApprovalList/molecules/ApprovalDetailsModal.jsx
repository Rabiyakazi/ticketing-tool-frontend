
"use client";

import { X } from "lucide-react";

import ApprovalActionModal from "./ApprovalActionModal";

export default function ApprovalDetailsModal({
  ticket,
  getTicketId,
  getSubject,
  getApprover,
  getApprovalStatus,
  getCreatedDate,
  getValue,
  formatDate,
  formatLabel,
  onClose,
  onApprove,
  onReject,
}) {
  if (!ticket) return null;

  const status = getApprovalStatus(ticket);

  return (
    <div
      className="pending-approval-modal-overlay"
      onClick={onClose}
    >
      <div
        className="pending-approval-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="approval-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pending-approval-modal-header">
          <div>
            <h2 id="approval-modal-title">
              Ticket Approval Details
            </h2>
            <p>
              Review the ticket information and approval status.
            </p>
          </div>

          <button
            type="button"
            className="pending-approval-close"
            aria-label="Close details"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="module-details-grid pending-approval-details">
          <div className="module-detail-item">
            <span className="module-detail-label">Ticket ID</span>
            <strong className="module-detail-value">
              {getTicketId(ticket)}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Subject</span>
            <strong className="module-detail-value">
              {getSubject(ticket)}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Approval Status</span>
            <strong className="module-detail-value">
              {formatLabel(status)}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Approver Name</span>
            <strong className="module-detail-value">
              {getApprover(ticket)}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Created Date</span>
            <strong className="module-detail-value">
              {formatDate(getCreatedDate(ticket))}
            </strong>
          </div>

          <div className="module-detail-item">
            <span className="module-detail-label">Priority</span>
            <strong className="module-detail-value">
              {formatLabel(
                getValue(ticket, ["priority", "priorityName"])
              )}
            </strong>
          </div>

          <div className="module-detail-item pending-approval-detail-full">
            <span className="module-detail-label">Description</span>
            <strong className="module-detail-value">
              {getValue(
                ticket,
                ["description", "ticketDescription", "details"],
                "No description available."
              )}
            </strong>
          </div>
        </div>

        <div className="pending-approval-modal-actions">
          <ApprovalActionModal
            status={status}
            onApprove={onApprove}
            onReject={onReject}
          />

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
