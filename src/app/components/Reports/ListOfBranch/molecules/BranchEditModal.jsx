
"use client";

import { X } from "lucide-react";

export default function BranchEditModal({
  editingBranch,
  editForm,
  handleEditChange,
  handleUpdate,
  closeEdit,
}) {
  if (!editingBranch) return null;

  return (
    <div
      className="pending-approval-modal-overlay"
      onClick={closeEdit}
    >
      <div
        className="pending-approval-modal list-branch-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pending-approval-modal-header">
          <div>
            <h2>Edit Branch</h2>
            <p>Update the branch information below.</p>
          </div>

          <button
            type="button"
            className="pending-approval-close"
            onClick={closeEdit}
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleUpdate}>
          <div className="module-form-grid list-branch-edit-grid">
            <div className="module-form-group">
              <label className="module-label" htmlFor="editBranchCode">
                Branch Code <span className="module-required">*</span>
              </label>
              <input
                className="module-input"
                id="editBranchCode"
                name="branchCode"
                type="text"
                placeholder="e.g. BLR001"
                value={editForm.branchCode}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label" htmlFor="editBranchState">
                State <span className="module-required">*</span>
              </label>
              <input
                className="module-input"
                id="editBranchState"
                name="state"
                type="text"
                placeholder="e.g. Karnataka"
                value={editForm.state}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label" htmlFor="editBranchName">
                Branch Name <span className="module-required">*</span>
              </label>
              <input
                className="module-input"
                id="editBranchName"
                name="branchName"
                type="text"
                placeholder="e.g. Bengaluru Main Branch"
                value={editForm.branchName}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label" htmlFor="editBranchCity">
                City <span className="module-required">*</span>
              </label>
              <input
                className="module-input"
                id="editBranchCity"
                name="city"
                type="text"
                placeholder="e.g. Bengaluru"
                value={editForm.city}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group list-branch-edit-full">
              <label className="module-label" htmlFor="editBranchAddress">
                Address <span className="module-required">*</span>
              </label>
              <textarea
                className="module-textarea"
                id="editBranchAddress"
                name="address"
                placeholder="Enter branch address"
                rows={3}
                value={editForm.address}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label" htmlFor="editBranchCountry">
                Country <span className="module-required">*</span>
              </label>
              <input
                className="module-input"
                id="editBranchCountry"
                name="country"
                type="text"
                placeholder="e.g. India"
                value={editForm.country}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label" htmlFor="editBranchStatus">
                Status
              </label>
              <select
                className="module-select"
                id="editBranchStatus"
                name="status"
                value={editForm.status}
                onChange={handleEditChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="pending-approval-modal-actions">
            <button
              type="button"
              className="module-btn module-btn-secondary"
              onClick={closeEdit}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="module-btn module-btn-primary"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
