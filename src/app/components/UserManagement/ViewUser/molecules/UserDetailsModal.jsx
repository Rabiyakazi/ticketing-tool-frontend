
"use client";

import { X } from "lucide-react";

export default function UserDetailsModal({
  selectedUser,
  onClose,
}) {
  if (!selectedUser) return null;

  function getField(...fields) {
    for (const field of fields) {
      const value = selectedUser?.[field];

      if (
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
      ) {
        if (typeof value === "object") {
          return (
            value.name ||
            value.label ||
            value.title ||
            value.email ||
            "—"
          );
        }

        return value;
      }
    }

    return "—";
  }

  const details = [
    {
      label: "Employee ID",
      value: getField("employeeId"),
    },
    {
      label: "Full Name",
      value: getField("name", "fullName"),
    },
    {
      label: "Email Address",
      value: getField("email"),
    },
    {
      label: "Mobile Number",
      value: getField("mobile", "mobileNo", "contactNumber"),
    },
    {
      label: "Role",
      value: getField("roleName", "role"),
    },
    {
      label: "Designation",
      value: getField("designationName", "designation"),
    },
    {
      label: "Department",
      value: getField("departmentName", "department"),
    },
    {
      label: "Branch",
      value: getField("branchName", "branch"),
    },
    {
      label: "Reporting Manager",
      value: getField("reportingManagerName", "reportingManager"),
    },
    {
      label: "Status",
      value: getField("status"),
    },
  ];

  return (
    <div
      className="list-tickets-modal-overlay"
      onClick={onClose}
    >
      <div
        className="list-tickets-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="userDetailsTitle"
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL HEADER */}
        <div className="list-tickets-modal-header">
          <div>
            <p>USER DETAILS</p>
            <h2 id="userDetailsTitle">
              {getField("name", "fullName")}
            </h2>
          </div>

          <button
            type="button"
            className="list-tickets-close-button"
            onClick={onClose}
            aria-label="Close user details"
          >
            <X size={18} />
          </button>
        </div>

        {/* USER DETAILS GRID */}
        <div className="module-details-grid list-tickets-details-grid">
          {details.map((item) => (
            <div
              className="module-detail-item"
              key={item.label}
            >
              <span className="module-detail-label">
                {item.label}
              </span>

              <strong className="module-detail-value">
                {String(item.value)}
              </strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
