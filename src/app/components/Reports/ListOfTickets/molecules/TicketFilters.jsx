
"use client";

import { Search } from "lucide-react";

export default function TicketFilters({
  filters,
  updateFilter,
  resetFilters,
  priorityOptions,
  statusOptions,
  assignedOptions,
}) {
  const filterFields = [
    {
      label: "Start Date",
      name: "startDate",
      type: "date",
    },
    {
      label: "End Date",
      name: "endDate",
      type: "date",
    },
    {
      label: "Created By",
      name: "createdBy",
      type: "text",
    },
    {
      label: "Ticket ID",
      name: "ticketId",
      type: "text",
    },
  ];

  const selectFields = [
    {
      label: "Priority",
      name: "priorityFilter",
      options: priorityOptions,
    },
    {
      label: "Ticket Status",
      name: "statusFilter",
      options: statusOptions,
    },
    {
      label: "Approval Status",
      name: "approvalFilter",
      options: ["All", "Pending", "Approved", "Rejected"],
    },
    {
      label: "Assigned To",
      name: "assignedFilter",
      options: ["All", ...assignedOptions],
    },
  ];

  return (
    <section className="module-card list-tickets-filter-card">
      <div className="module-card-header list-tickets-filter-heading">
        <div>
          <h2>Filter Tickets</h2>
          <p>Search and filter tickets using the options below.</p>
        </div>
        <Search size={19} />
      </div>

      <div className="list-tickets-filter-grid">
        {filterFields.map((field) => (
          <div className="module-form-group" key={field.name}>
            <label className="module-label" htmlFor={field.name}>
              {field.label}
            </label>
            <input
              id={field.name}
              className="module-input"
              type={field.type}
              value={filters[field.name]}
              onChange={(event) =>
                updateFilter(field.name, event.target.value)
              }
            />
          </div>
        ))}

        {selectFields.map((field) => (
          <div className="module-form-group" key={field.name}>
            <label className="module-label" htmlFor={field.name}>
              {field.label}
            </label>
            <select
              id={field.name}
              className="module-select"
              value={filters[field.name]}
              onChange={(event) =>
                updateFilter(field.name, event.target.value)
              }
            >
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="list-tickets-filter-actions">
        <button
          type="button"
          className="module-btn module-btn-secondary"
          onClick={resetFilters}
        >
          Reset Filters
        </button>
      </div>
    </section>
  );
}
