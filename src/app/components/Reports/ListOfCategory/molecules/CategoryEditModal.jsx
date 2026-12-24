
"use client";

import { X } from "lucide-react";

export default function CategoryEditModal({
  show,
  formData,
  activeDepartments,
  getDepartmentId,
  onChange,
  onClose,
  onSubmit,
}) {
  if (!show) return null;

  const overlayStyle = {
    position: "fixed",
    inset: 0,
    zIndex: 99999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    background: "rgba(15, 23, 42, 0.58)",
    backdropFilter: "blur(3px)",
  };

  const modalStyle = {
    width: "100%",
    maxWidth: "720px",
    maxHeight: "90vh",
    background: "var(--surface, #ffffff)",
    borderRadius: "14px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.22)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    margin: "auto",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "22px 26px",
    borderBottom: "1px solid var(--border, #e5e7eb)",
    flexShrink: 0,
  };

  const bodyStyle = {
    padding: "24px 26px",
    overflowY: "auto",
    flex: 1,
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "20px",
  };

  const fieldStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    minWidth: 0,
  };

  const labelStyle = {
    fontSize: "13px",
    fontWeight: 600,
    color: "var(--text, #222b45)",
  };

  const inputStyle = {
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
  };

  const fullWidthStyle = {
    gridColumn: "1 / -1",
  };

  const footerStyle = {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "12px",
    padding: "17px 26px",
    borderTop: "1px solid var(--border, #e5e7eb)",
    background: "var(--surface, #ffffff)",
    flexShrink: 0,
  };

  return (
    <div
      style={overlayStyle}
      onClick={onClose}
    >
      <div
        style={modalStyle}
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER */}
        <div style={headerStyle}>
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: "19px",
                fontWeight: 700,
                color: "var(--text, #222b45)",
              }}
            >
              Edit Category
            </h2>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: "13px",
                color: "var(--text-muted, #777)",
              }}
            >
              Update the category information below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              width: "34px",
              height: "34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
              borderRadius: "8px",
              background: "transparent",
              color: "var(--text, #222b45)",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* FORM BODY */}
        <form
          onSubmit={onSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            minHeight: 0,
            overflow: "hidden",
          }}
        >
          <div style={bodyStyle}>
            <div style={{ marginBottom: "22px" }}>
              <h3
                style={{
                  margin: 0,
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "var(--text, #222b45)",
                }}
              >
                Category Information
              </h3>

              <p
                style={{
                  margin: "5px 0 0",
                  fontSize: "12px",
                  color: "var(--text-muted, #777)",
                }}
              >
                Edit the basic details of this category.
              </p>
            </div>

            <div style={gridStyle}>
              {/* CATEGORY NAME */}
              <div style={fieldStyle}>
                <label className="module-label" style={labelStyle}>
                  Category Name <span className="module-required">*</span>
                </label>

                <input
                  type="text"
                  name="categoryName"
                  className="module-input"
                  style={inputStyle}
                  value={formData.categoryName}
                  onChange={onChange}
                  placeholder="Enter category name"
                  required
                />
              </div>

              {/* SUBCATEGORY */}
              <div style={fieldStyle}>
                <label className="module-label" style={labelStyle}>
                  Subcategory
                </label>

                <input
                  type="text"
                  name="subCategory"
                  className="module-input"
                  style={inputStyle}
                  value={formData.subCategory}
                  onChange={onChange}
                  placeholder="Enter subcategory"
                />
              </div>

              {/* DEPARTMENT */}
              <div style={fieldStyle}>
                <label className="module-label" style={labelStyle}>
                  Assigned Department
                </label>

                <select
                  name="departmentId"
                  className="module-select"
                  style={inputStyle}
                  value={formData.departmentId}
                  onChange={onChange}
                >
                  <option value="">Select Department</option>

                  {activeDepartments.map((department, index) => {
                    const departmentId = getDepartmentId(department);

                    return (
                      <option
                        key={departmentId ?? index}
                        value={departmentId ?? ""}
                      >
                        {department.departmentName ||
                          department.name ||
                          "Department"}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* STATUS */}
              <div style={fieldStyle}>
                <label className="module-label" style={labelStyle}>
                  Status
                </label>

                <select
                  name="status"
                  className="module-select"
                  style={inputStyle}
                  value={formData.status}
                  onChange={onChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {/* DESCRIPTION */}
              <div style={{ ...fieldStyle, ...fullWidthStyle }}>
                <label className="module-label" style={labelStyle}>
                  Description
                </label>

                <textarea
                  name="description"
                  className="module-textarea"
                  style={{
                    ...inputStyle,
                    minHeight: "100px",
                    resize: "vertical",
                  }}
                  value={formData.description}
                  onChange={onChange}
                  placeholder="Enter category description"
                  rows={4}
                />
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div style={footerStyle}>
            <button
              type="button"
              className="module-btn module-btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="module-btn module-btn-primary"
            >
              Update Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
