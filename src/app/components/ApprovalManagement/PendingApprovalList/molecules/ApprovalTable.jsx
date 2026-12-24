
"use client";

import {
  Eye,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import ApprovalActionModal from "./ApprovalActionModal";

export default function ApprovalTable({
  tickets,
  currentPage,
  totalPages,
  filteredTicketsCount,
  pendingCount,
  getTicketId,
  getSubject,
  getApprover,
  getApprovalStatus,
  formatLabel,
  onView,
  onApprove,
  onReject,
  onPrevious,
  onNext,
}) {
  return (
    <section className="module-card pending-approval-table-card">
      <div className="pending-approval-table-header">
        <div>
          <h2>Approval Records</h2>
          <p>
            Showing {filteredTicketsCount} approval record
            {filteredTicketsCount === 1 ? "" : "s"}.
            {` ${pendingCount} pending.`}
          </p>
        </div>
      </div>

      <div className="module-table-wrapper">
        <table className="module-table pending-approval-table">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Ticket ID</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Approver Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tickets.length > 0 ? (
              tickets.map((ticket, index) => {
                const status = getApprovalStatus(ticket);
                const displayStatus = formatLabel(status);

                return (
                  <tr key={`${getTicketId(ticket)}-${index}`}>
                    <td>
                      {(currentPage - 1) * 10 + index + 1}
                    </td>

                    <td className="pending-approval-ticket-id">
                      {getTicketId(ticket)}
                    </td>

                    <td className="pending-approval-subject">
                      {getSubject(ticket)}
                    </td>

                    <td>
                      <span
                        className={`pending-approval-status pending-approval-status-${status}`}
                      >
                        {displayStatus}
                      </span>
                    </td>

                    <td>{getApprover(ticket)}</td>

                    <td>
                      <div className="pending-approval-actions">
                        <button
                          type="button"
                          className="pending-approval-action pending-approval-view"
                          onClick={() => onView(ticket)}
                        >
                          <Eye size={14} />
                          View
                        </button>

                        <ApprovalActionModal
                          status={status}
                          onApprove={() => onApprove(ticket)}
                          onReject={() => onReject(ticket)}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6}>
                  <div className="pending-approval-empty">
                    <Search size={25} />
                    <strong>No approval records found</strong>
                    <span>Try changing or clearing your filters.</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {filteredTicketsCount > 0 && (
        <div className="module-pagination pending-approval-pagination">
          <span>
            Showing {(currentPage - 1) * 10 + 1} to{" "}
            {Math.min(currentPage * 10, filteredTicketsCount)} of{" "}
            {filteredTicketsCount} records
          </span>

          <div className="pending-approval-pagination-buttons">
            <button
              type="button"
              className="module-page-btn"
              disabled={currentPage === 1}
              onClick={onPrevious}
            >
              <ChevronLeft size={15} />
              Previous
            </button>

            <span className="pending-approval-page-number">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              className="module-page-btn"
              disabled={currentPage === totalPages}
              onClick={onNext}
            >
              Next
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
