
"use client";

import { X } from "lucide-react";

export default function TicketDetailsModal({
  selectedTicket,
  setSelectedTicket,
  getTicketId,
  getSubject,
  getApprovalStatus,
  getTicketStatus,
  getPriority,
  getCreatedBy,
  getAssignedTo,
  getTicketDate,
  formatDate,
}) {
  if (!selectedTicket) return null;

  const details = [
    ["Ticket ID", getTicketId(selectedTicket)],
    ["Subject", getSubject(selectedTicket)],
    ["Created By", getCreatedBy(selectedTicket)],
    ["Created Date", formatDate(getTicketDate(selectedTicket))],
    ["Priority", getPriority(selectedTicket)],
    ["Ticket Status", getTicketStatus(selectedTicket)],
    ["Approval Status", getApprovalStatus(selectedTicket)],
    ["Assigned To", getAssignedTo(selectedTicket)],
    ["Description", selectedTicket.description || "—", true],
    ["Remarks", selectedTicket.remarks || "—", true],
  ];

  return (
    <div
      className="list-tickets-modal-overlay"
      onClick={() => setSelectedTicket(null)}
    >
      <div
        className="list-tickets-modal"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="list-tickets-modal-header">
          <div>
            <p>TICKET DETAILS</p>
            <h2>{getTicketId(selectedTicket)}</h2>
          </div>

          <button
            type="button"
            className="list-tickets-close-button"
            onClick={() => setSelectedTicket(null)}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="module-details-grid list-tickets-details-grid">
          {details.map(([label, value, fullWidth]) => (
            <div
              className={`module-detail-item ${
                fullWidth ? "list-tickets-detail-full" : ""
              }`}
              key={label}
            >
              <span className="module-detail-label">{label}</span>
              <span className="module-detail-value">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
