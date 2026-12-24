
"use client";

import { X } from "lucide-react";

export default function CategoryViewModal({
  selectedCategory,
  getCategoryName,
  getSubcategory,
  getDepartment,
  departments,
  getStatus,
  onClose,
}) {
  if (!selectedCategory) return null;

  const overlayStyle = {
    position: "fixed",
    inset: 0,
    zIndex: 99999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    background: "rgba(15, 23, 42, 0.55)",
    backdropFilter: "blur(3px)",
  };

  const modalStyle = {
    position: "relative",
    width: "100%",
    maxWidth: "720px",
    maxHeight: "90vh",
    overflowY: "auto",
    margin: "auto",
    background: "#ffffff",
    borderRadius: "12px",
    padding: "25px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.2)",
  };

  return (
    <div
      className="list-category-overlay"
      style={overlayStyle}
      onClick={onClose}
    >
      <div
        className="list-category-modal"
        style={modalStyle}
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-details-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pending-approval-modal-header">
          <div>
            <h2 id="category-details-title">Category Details</h2>
            <p>View the category information.</p>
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

        <div className="module-details-grid">
          <div className="module-detail-item">
            <label className="module-detail-label">
              Category Name
            </label>
            <p className="module-detail-value">
              {getCategoryName(selectedCategory) || "-"}
            </p>
          </div>

          <div className="module-detail-item">
            <label className="module-detail-label">
              Subcategory
            </label>
            <p className="module-detail-value">
              {getSubcategory(selectedCategory) || "-"}
            </p>
          </div>

          <div className="module-detail-item">
            <label className="module-detail-label">
              Department
            </label>
            <p className="module-detail-value">
              {getDepartment(selectedCategory, departments)}
            </p>
          </div>

          <div className="module-detail-item">
            <label className="module-detail-label">
              Status
            </label>
            <p className="module-detail-value">
              {getStatus(selectedCategory)}
            </p>
          </div>

          <div
            className="module-detail-item"
            style={{ gridColumn: "1 / -1" }}
          >
            <label className="module-detail-label">
              Description
            </label>
            <p className="module-detail-value">
              {selectedCategory.description || "-"}
            </p>
          </div>
        </div>

        <div className="list-category-modal-footer">
          <button
            type="button"
            className="module-btn module-btn-secondary"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
