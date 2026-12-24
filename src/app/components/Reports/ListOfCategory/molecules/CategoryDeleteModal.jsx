"use client";

import { X } from "lucide-react";

export default function CategoryDeleteModal({
  selectedCategory,
  getCategoryName,
  onClose,
  onConfirm,
}) {
  if (!selectedCategory) return null;

  return (
    <div
      className="list-category-overlay"
      onClick={onClose}
    >
      <div
        className="list-category-modal list-category-delete-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pending-approval-modal-header">
          <div>
            <h2>Delete Category</h2>
            <p>Confirm your action.</p>
          </div>

          <button
            type="button"
            className="list-category-close-button"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="pending-approval-modal-body">
          <p>
            Are you sure you want to delete the category{" "}
            <strong>
              {getCategoryName(selectedCategory)}
            </strong>
            ?
          </p>

          <p>This action cannot be undone.</p>
        </div>

        <div className="list-category-modal-footer">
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