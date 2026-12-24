
"use client";

import { useEffect, useState } from "react";

const GROUP_STORAGE_KEY = "cyradesk_groups";
const USER_STORAGE_KEY = "cyradesk_users";

const initialForm = {
  groupName: "",
  status: "Active",
};

export default function AddGroup() {
  const [form, setForm] = useState(initialForm);
  const [users, setUsers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);

  useEffect(() => {
    try {
      const savedUsers = JSON.parse(
        localStorage.getItem(USER_STORAGE_KEY) || "[]"
      );

      setUsers(Array.isArray(savedUsers) ? savedUsers : []);
    } catch (error) {
      setUsers([]);
    }
  }, []);

  const getUserId = (user, index) =>
    String(user.id ?? user.userId ?? user.email ?? index);

  const getUserName = (user) => {
    if (user.name) return user.name;
    if (user.fullName) return user.fullName;

    const firstName = user.firstName || "";
    const lastName = user.lastName || "";
    const fullName = `${firstName} ${lastName}`.trim();

    return fullName || user.email || user.username || "Unnamed User";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMemberChange = (memberId) => {
    setSelectedMembers((prev) =>
      prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId]
    );
  };

  const handleReset = () => {
    setForm(initialForm);
    setSelectedMembers([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedUsers = users.filter((user, index) =>
      selectedMembers.includes(getUserId(user, index))
    );

    const newGroup = {
      id: Date.now(),
      groupName: form.groupName.trim(),
      memberIds: selectedMembers,
      memberNames: selectedUsers.map(getUserName),
      status: form.status,
      createdAt: new Date().toISOString(),
    };

    try {
      const savedGroups = JSON.parse(
        localStorage.getItem(GROUP_STORAGE_KEY) || "[]"
      );

      if (!Array.isArray(savedGroups)) {
        throw new Error("Invalid group data");
      }

      savedGroups.push(newGroup);

      localStorage.setItem(
        GROUP_STORAGE_KEY,
        JSON.stringify(savedGroups)
      );

      alert("Group created successfully!");
      handleReset();
    } catch (error) {
      console.error("Unable to create group:", error);
      alert("Unable to create group. Please try again.");
    }
  };

  return (
    <div className="module-container">
      <header className="module-page-header">
        <h1>Add Group</h1>
        <p>
          Create and manage group information in your ticketing workspace.
        </p>
      </header>

      <form className="module-card add-group-card" onSubmit={handleSubmit}>
        <div className="module-card-header">
          <h2>Group Information</h2>
          <p>Enter group details and assign members.</p>
        </div>

        <div className="module-form-grid add-group-grid">
          <div className="module-form-group">
            <label htmlFor="groupName" className="module-label">
              Group Name <span className="module-required">*</span>
            </label>

            <input
              type="text"
              id="groupName"
              name="groupName"
              className="module-input"
              placeholder="e.g. Technical Support"
              value={form.groupName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label htmlFor="status" className="module-label">
              Status
            </label>

            <select
              id="status"
              name="status"
              className="module-select"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="add-group-members-section">
          <div className="add-group-members-header">
            <div>
              <h3>Members</h3>
              <p>Select users to add to this group.</p>
            </div>

            {selectedMembers.length > 0 && (
              <span className="add-group-selected-count">
                {selectedMembers.length} selected
              </span>
            )}
          </div>

          {users.length === 0 ? (
            <div className="add-group-empty-members">
              <p>No users available</p>
              <span>
                Create users in User Management to assign them to this group.
              </span>
            </div>
          ) : (
            <div className="add-group-members-list">
              {users.map((user, index) => {
                const memberId = getUserId(user, index);

                return (
                  <label
                    key={memberId}
                    className="add-group-member-item"
                  >
                    <input
                      type="checkbox"
                      checked={selectedMembers.includes(memberId)}
                      onChange={() => handleMemberChange(memberId)}
                    />

                    <span className="add-group-member-details">
                      <strong>{getUserName(user)}</strong>
                      {user.email && <small>{user.email}</small>}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        <div className="module-actions">
          <button type="submit" className="module-btn module-btn-primary">
            Create Group
          </button>

          <button
            type="button"
            className="module-btn module-btn-secondary"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
