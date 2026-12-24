
"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function TicketTable({
  filteredTickets,
  paginatedTickets,
  currentPage,
  pageSize,
  getTicketId,
  getSubject,
  getApprovalStatus,
  getStatusClass,
  getTicketStatus,
  getPriority,
  getCreatedBy,
  getAssignedTo,
  formatDate,
  getTicketDate,
  handleView,
  openEdit,
  handleDelete,
}) {
  return (
    <section className="module-card list-tickets-table-card">
      <div className="module-card-header list-tickets-table-header">
        <div>
          <h2>Ticket List</h2>
          <p>
            Showing{" "}
            {filteredTickets.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {" - "}
            {Math.min(currentPage * pageSize, filteredTickets.length)}
            {" of "}
            {filteredTickets.length} tickets
          </p>
        </div>
      </div>

      <div className="module-table-wrapper">
        <table className="module-table list-tickets-table">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Ticket ID</th>
              <th>Subject</th>
              <th>Approval Status</th>
              <th>Ticket Status</th>
              <th>Priority</th>
              <th>Created By</th>
              <th>Assigned To</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedTickets.length > 0 ? (
              paginatedTickets.map((ticket, index) => (
                <tr key={getTicketId(ticket) + index}>
                  <td>{(currentPage - 1) * pageSize + index + 1}</td>

                  <td className="list-tickets-ticket-id">
                    {getTicketId(ticket)}
                  </td>

                  <td className="list-tickets-subject">
                    <span title={getSubject(ticket)}>
                      {getSubject(ticket)}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`list-tickets-badge ${getStatusClass(
                        getApprovalStatus(ticket)
                      )}`}
                    >
                      {getApprovalStatus(ticket)}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`list-tickets-badge ${getStatusClass(
                        getTicketStatus(ticket)
                      )}`}
                    >
                      {getTicketStatus(ticket)}
                    </span>
                  </td>

                  <td>{getPriority(ticket)}</td>
                  <td>{getCreatedBy(ticket)}</td>
                  <td>{getAssignedTo(ticket)}</td>

                  <td className="list-tickets-date">
                    {formatDate(getTicketDate(ticket))}
                  </td>

                  <td>
                    <div className="list-tickets-actions">
                      <button
                        type="button"
                        className="list-tickets-view-button"
                        title="View"
                        onClick={() => handleView(ticket)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        type="button"
                        className="list-tickets-edit-button"
                        title="Edit"
                        onClick={() => openEdit(ticket)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="list-tickets-delete-button"
                        title="Delete"
                        onClick={() => handleDelete(ticket)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="list-tickets-empty-state">
                  <div className="list-tickets-empty-icon">
                    <Eye size={20} />
                  </div>
                  <strong>No tickets found</strong>
                  <span>Try changing your filters.</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
