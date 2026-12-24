"use client";

import { X } from "lucide-react";

export default function GroupEditModal({
  editingGroup,
  formData,
  setFormData,
  users,
  getUserId,
  getUserName,
  onClose,
  onSubmit,
}) {
  if (!editingGroup) return null;

  return (
    <div className="status-modal-overlay" onClick={onClose}>
      <div
        className="status-modal status-edit-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="status-modal-header">
          <div>
            <h3>Edit Group</h3>
            <p>Update the group information below.</p>
          </div>

          <button
            type="button"
            className="status-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form className="status-edit-form" onSubmit={onSubmit}>
          <div className="module-form-grid">
            <div className="module-form-group">
              <label className="module-label">
                Group Name <span>*</span>
              </label>

              <input
                type="text"
                className="module-input"
                placeholder="Enter group name"
                value={formData.groupName}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    groupName: event.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="module-form-group">
              <label className="module-label">
                Status <span>*</span>
              </label>

              <select
                className="module-select"
                value={formData.status}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    status: event.target.value,
                  }))
                }
                required
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* ASSIGNED MEMBERS */}
          <div className="module-form-group">
            <label className="module-label">Assigned Members</label>

            {users.length > 0 ? (
              <div className="module-form-grid">
                {users.map((user, index) => {
                  const userId = String(getUserId(user));

                  if (!userId) return null;

                  return (
                    <label
                      key={userId || index}
                      className="module-label"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "9px",
                        fontWeight: 400,
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.members.includes(userId)}
                        onChange={(event) => {
                          setFormData((previous) => ({
                            ...previous,
                            members: event.target.checked
                              ? [...previous.members, userId]
                              : previous.members.filter(
                                  (id) => id !== userId
                                ),
                          }));
                        }}
                      />

                      {getUserName(user)}
                    </label>
                  );
                })}
              </div>
            ) : (
              <p>No users available.</p>
            )}
          </div>

          <div className="status-modal-footer status-edit-footer">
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
              Update Group
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}