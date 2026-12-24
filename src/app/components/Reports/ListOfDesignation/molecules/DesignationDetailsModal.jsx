
"use client";

import { X } from "lucide-react";

export default function DesignationDetailsModal({
  designation,
  onClose,
  getTitle,
  getLevel,
  getDepartment,
  getDescription,
  getStatus,
}) {
  if (!designation) return null;

  return (
    <div
      className="list-designation-modal-overlay"
      onClick={onClose}
    >
      <div
        className="list-designation-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="list-designation-modal-header">
          <div>
            <h2>Designation Details</h2>
            <p>View designation information</p>
          </div>

          <button
            type="button"
            className="list-designation-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="list-designation-details">
          <div>
            <span>Designation Title</span>
            <strong>{getTitle(designation) || "—"}</strong>
          </div>

          <div>
            <span>Level</span>
            <strong>{getLevel(designation) || "—"}</strong>
          </div>

          <div>
            <span>Associated Department</span>
            <strong>{getDepartment(designation) || "—"}</strong>
          </div>

          <div>
            <span>Status</span>
            <strong>{getStatus(designation) || "—"}</strong>
          </div>

          <div className="list-designation-full">
            <span>Description</span>
            <strong>{getDescription(designation) || "—"}</strong>
          </div>
        </div>

        <div className="list-designation-modal-footer">
          <button
            type="button"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
