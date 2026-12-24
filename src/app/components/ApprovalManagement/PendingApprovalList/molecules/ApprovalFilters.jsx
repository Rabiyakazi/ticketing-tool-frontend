
"use client";

import { X } from "lucide-react";

export default function ApprovalFilters({
  approverFilter,
  statusFilter,
  fromDate,
  toDate,
  approverOptions,
  onApproverChange,
  onStatusChange,
  onFromDateChange,
  onToDateChange,
  onReset,
}) {
  return (
    <section className="module-card pending-approval-filter-card">
      <div className="module-card-header">
        <div>
          <h2>Filter Approvals</h2>
          <p>Find approval records using the filters below.</p>
        </div>
      </div>

      <div className="pending-approval-filter-grid">
        <div className="module-form-group">
          <label className="module-label">Approver Name</label>
          <select
            className="module-select"
            value={approverFilter}
            onChange={(event) => onApproverChange(event.target.value)}
          >
            <option value="">All Approvers</option>
            {approverOptions.map((approver) => (
              <option key={approver} value={approver}>
                {approver}
              </option>
            ))}
          </select>
        </div>

        <div className="module-form-group">
          <label className="module-label">Approval Status</label>
          <select
            className="module-select"
            value={statusFilter}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="module-form-group">
          <label className="module-label">From Date</label>
          <input
            className="module-input"
            type="date"
            value={fromDate}
            onChange={(event) => onFromDateChange(event.target.value)}
          />
        </div>

        <div className="module-form-group">
          <label className="module-label">To Date</label>
          <input
            className="module-input"
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(event) => onToDateChange(event.target.value)}
          />
        </div>
      </div>

      <div className="module-actions pending-approval-filter-actions">
        <button
          type="button"
          className="module-btn module-btn-secondary"
          onClick={onReset}
        >
          <X size={15} />
          Reset Filters
        </button>
      </div>
    </section>
  );
}
