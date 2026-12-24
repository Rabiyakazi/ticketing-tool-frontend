
"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";

import ApprovalFilters from "./molecules/ApprovalFilters";
import ApprovalTable from "./molecules/ApprovalTable";
import ApprovalDetailsModal from "./molecules/ApprovalDetailsModal";

const STORAGE_KEY = "cyradesk_tickets";
const PAGE_SIZE = 10;

// Read tickets from localStorage.
function readTickets() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Get the first available value from the supplied keys.
function getValue(ticket, keys, fallback = "") {
  for (const key of keys) {
    const value = ticket?.[key];

    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }

  return fallback;
}

function getTicketId(ticket) {
  return getValue(
    ticket,
    ["ticketId", "ticketNumber", "id", "requestId"],
    "—"
  );
}

function getSubject(ticket) {
  return getValue(
    ticket,
    ["subject", "ticketSubject", "title", "description"],
    "No subject"
  );
}

function getApprover(ticket) {
  const approver = getValue(ticket, [
    "approverName",
    "approver",
    "approvalBy",
    "assignedApprover",
  ]);

  if (typeof approver === "object" && approver !== null) {
    return getValue(
      approver,
      ["name", "fullName", "username"],
      "Not assigned"
    );
  }

  return approver || "Not assigned";
}

function getApprovalStatus(ticket) {
  const status = getValue(
    ticket,
    ["approvalStatus", "approval_status"],
    "Pending"
  );

  return String(status).toLowerCase();
}

function needsApproval(ticket) {
  const required = String(
    getValue(ticket, ["approvalRequired", "requiresApproval"], "")
  ).toLowerCase();

  return (
    required === "yes" ||
    required === "true" ||
    required === "1" ||
    Boolean(
      getValue(ticket, [
        "approverName",
        "approver",
        "approvalBy",
        "assignedApprover",
        "approvalStatus",
        "approval_status",
      ])
    )
  );
}

function formatLabel(value) {
  if (!value) return "—";

  return String(value)
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// Supports DD-MM-YYYY, DD/MM/YYYY and standard date values.
function getDateValue(value) {
  if (!value) return null;

  if (typeof value === "string") {
    const text = value.trim();

    const parts = text.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);

    if (parts) {
      const [, day, month, year] = parts;
      const date = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
      );

      // Reject invalid dates such as 31-02-2026.
      if (
        date.getFullYear() !== Number(year) ||
        date.getMonth() !== Number(month) - 1 ||
        date.getDate() !== Number(day)
      ) {
        return null;
      }

      return date;
    }
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(value) {
  const date = getDateValue(value);

  if (!date) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getCreatedDate(ticket) {
  return getValue(ticket, [
    "createdAt",
    "createdDate",
    "dateCreated",
    "ticketDate",
    "submittedAt",
  ]);
}

export default function PendingApprovalList() {
  const [tickets, setTickets] = useState([]);

  const [approverFilter, setApproverFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [message, setMessage] = useState("");

  // Load tickets when the component opens.
  useEffect(() => {
    setTickets(readTickets());
  }, []);

  // Get only tickets that require approval.
  const approvalTickets = useMemo(
    () => tickets.filter(needsApproval),
    [tickets]
  );

  // Prepare the approver dropdown options.
  const approverOptions = useMemo(() => {
    return [
      ...new Set(
        approvalTickets
          .map(getApprover)
          .filter((name) => name && name !== "Not assigned")
      ),
    ].sort((a, b) => a.localeCompare(b));
  }, [approvalTickets]);

  // Apply the selected filters.
  const filteredTickets = useMemo(() => {
    const startDate = fromDate
      ? new Date(`${fromDate}T00:00:00`)
      : null;

    const endDate = toDate
      ? new Date(`${toDate}T23:59:59`)
      : null;

    return approvalTickets.filter((ticket) => {
      const approver = getApprover(ticket);
      const status = getApprovalStatus(ticket);
      const ticketDate = getDateValue(getCreatedDate(ticket));

      const matchesApprover =
        !approverFilter || approver === approverFilter;

      const matchesStatus =
        !statusFilter || status === statusFilter.toLowerCase();

      const matchesFromDate =
        !startDate || (ticketDate && ticketDate >= startDate);

      const matchesToDate =
        !endDate || (ticketDate && ticketDate <= endDate);

      return (
        matchesApprover &&
        matchesStatus &&
        matchesFromDate &&
        matchesToDate
      );
    });
  }, [
    approvalTickets,
    approverFilter,
    statusFilter,
    fromDate,
    toDate,
  ]);

  // Pagination.
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTickets.length / PAGE_SIZE)
  );

  const paginatedTickets = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return filteredTickets.slice(
      startIndex,
      startIndex + PAGE_SIZE
    );
  }, [filteredTickets, currentPage]);

  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages));
  }, [totalPages]);

  // Save updated tickets to localStorage.
  function saveTickets(updatedTickets) {
    setTickets(updatedTickets);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedTickets)
      );

      return true;
    } catch {
      setMessage("Unable to save the approval update.");
      return false;
    }
  }

  // Approve or reject a ticket.
  function updateApproval(ticketToUpdate, newStatus) {
    const ticketId = getTicketId(ticketToUpdate);

    const updatedTickets = tickets.map((ticket) => {
      if (String(getTicketId(ticket)) !== String(ticketId)) {
        return ticket;
      }

      return {
        ...ticket,
        approvalStatus: newStatus,
        lastModifiedAt: new Date().toISOString(),
      };
    });

    const savedSuccessfully = saveTickets(updatedTickets);

    if (!savedSuccessfully) return;

    const updatedSelectedTicket = updatedTickets.find(
      (ticket) =>
        String(getTicketId(ticket)) === String(ticketId)
    );

    if (updatedSelectedTicket) {
      setSelectedTicket(updatedSelectedTicket);
    }

    setMessage(
      `Ticket ${ticketId} has been ${newStatus.toLowerCase()}.`
    );
  }

  // Reset all filters.
  function resetFilters() {
    setApproverFilter("");
    setStatusFilter("");
    setFromDate("");
    setToDate("");
    setCurrentPage(1);
  }

  // Update a filter and return to the first page.
  function handleFilterChange(setter, value) {
    setter(value);
    setCurrentPage(1);
  }

  const pendingCount = approvalTickets.filter(
    (ticket) => getApprovalStatus(ticket) === "pending"
  ).length;

  return (
    <div className="module-container pending-approval-page">
      {/* Page heading */}
      <div className="module-page-header pending-approval-header">
        <div>
          <h1>Pending / Approval List</h1>
          <p>
            Review, approve or reject tickets awaiting approval.
          </p>
        </div>

        <div className="pending-approval-total">
          <span>Total Records</span>
          <strong>{approvalTickets.length}</strong>
        </div>
      </div>

      {/* Success or error message */}
      {message && (
        <div className="module-success pending-approval-message">
          <span>{message}</span>

          <button
            type="button"
            aria-label="Close message"
            onClick={() => setMessage("")}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Filters */}
      <ApprovalFilters
        approverFilter={approverFilter}
        statusFilter={statusFilter}
        fromDate={fromDate}
        toDate={toDate}
        approverOptions={approverOptions}
        onApproverChange={(value) =>
          handleFilterChange(setApproverFilter, value)
        }
        onStatusChange={(value) =>
          handleFilterChange(setStatusFilter, value)
        }
        onFromDateChange={(value) =>
          handleFilterChange(setFromDate, value)
        }
        onToDateChange={(value) =>
          handleFilterChange(setToDate, value)
        }
        onReset={resetFilters}
      />

      {/* Approval table */}
      <ApprovalTable
        tickets={paginatedTickets}
        currentPage={currentPage}
        totalPages={totalPages}
        filteredTicketsCount={filteredTickets.length}
        pendingCount={pendingCount}
        getTicketId={getTicketId}
        getSubject={getSubject}
        getApprover={getApprover}
        getApprovalStatus={getApprovalStatus}
        formatLabel={formatLabel}
        onView={setSelectedTicket}
        onApprove={(ticket) =>
          updateApproval(ticket, "Approved")
        }
        onReject={(ticket) =>
          updateApproval(ticket, "Rejected")
        }
        onPrevious={() =>
          setCurrentPage((page) => Math.max(1, page - 1))
        }
        onNext={() =>
          setCurrentPage((page) =>
            Math.min(totalPages, page + 1)
          )
        }
      />

      {/* Ticket details popup */}
      <ApprovalDetailsModal
        ticket={selectedTicket}
        getTicketId={getTicketId}
        getSubject={getSubject}
        getApprover={getApprover}
        getApprovalStatus={getApprovalStatus}
        getCreatedDate={getCreatedDate}
        getValue={getValue}
        formatDate={formatDate}
        formatLabel={formatLabel}
        onClose={() => setSelectedTicket(null)}
        onApprove={() =>
          selectedTicket &&
          updateApproval(selectedTicket, "Approved")
        }
        onReject={() =>
          selectedTicket &&
          updateApproval(selectedTicket, "Rejected")
        }
      />
    </div>
  );
}
