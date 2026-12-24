
"use client";

import { X } from "lucide-react";

export default function PriorityDeleteModal({
  deletingPriority,
  getPriorityName,
  onClose,
  onConfirm,
}) {
  if (!deletingPriority) return null;

  return (
    <div
      className="priority-modal-overlay"
      onClick={onClose}
    >
      <div
        className="priority-modal priority-delete-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="priority-modal-header">
          <h2>Delete Priority</h2>

          <button
            type="button"
            className="priority-modal-close"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <p className="priority-delete-message">
          Are you sure you want to delete{" "}
          <strong>{getPriorityName(deletingPriority.priority)}</strong>?
          This action cannot be undone.
        </p>

        <div className="priority-modal-footer">
          <button
            type="button"
            className="module-btn module-btn-secondary"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="module-btn module-btn-danger"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
