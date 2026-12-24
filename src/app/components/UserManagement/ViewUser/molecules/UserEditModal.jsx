
"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function UserEditModal({
  selectedUser,
  onSave,
  onClose,
}) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (!selectedUser) return;

    setFormData({
      employeeId: selectedUser.employeeId || "",
      name: selectedUser.name || selectedUser.fullName || "",
      username: selectedUser.username || "",
      mobileNo: selectedUser.mobileNo || "",
      email: selectedUser.email || "",
      roleName: selectedUser.roleName || selectedUser.role || "",
      designationName:
        selectedUser.designationName ||
        selectedUser.designation ||
        "",
      departmentName:
        selectedUser.departmentName ||
        selectedUser.department ||
        "",
      branchName:
        selectedUser.branchName || selectedUser.branch || "",
      reportingManagerName:
        selectedUser.reportingManagerName ||
        selectedUser.reportingManager ||
        "",
      managerEmail: selectedUser.managerEmail || "",
      location: selectedUser.location || "",
      status: selectedUser.status || "Active",
    });
  }, [selectedUser]);

  if (!selectedUser) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.employeeId.trim() ||
      !formData.name.trim() ||
      !formData.username.trim() ||
      !formData.email.trim()
    ) {
      window.alert(
        "Please fill Employee ID, Name, Username and Email."
      );
      return;
    }

    onSave({
      ...selectedUser,
      ...formData,
      fullName: formData.name,
      role: formData.roleName,
      designation: formData.designationName,
      department: formData.departmentName,
      branch: formData.branchName,
      reportingManager: formData.reportingManagerName,
    });
  };

  const fields = [
    { name: "employeeId", label: "Employee ID" },
    { name: "name", label: "Name" },
    { name: "username", label: "Username" },
    { name: "mobileNo", label: "Mobile No" },
    { name: "email", label: "Email" },
    { name: "roleName", label: "Role" },
    { name: "designationName", label: "Designation" },
    { name: "departmentName", label: "Department" },
    { name: "branchName", label: "Branch" },
    {
      name: "reportingManagerName",
      label: "Reporting Manager",
    },
    { name: "managerEmail", label: "Manager Email" },
    { name: "location", label: "Location" },
  ];

  return (
    <div className="view-user-modal-overlay">
      <div className="view-user-modal">
        <div className="view-user-modal-header">
          <h2>Edit User</h2>

          <button
            type="button"
            onClick={onClose}
            title="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="view-user-details-grid">
            {fields.map((field) => (
              <div
                className="module-form-group"
                key={field.name}
              >
                <label className="module-label">
                  {field.label}
                </label>

                <input
                  className="module-input"
                  type="text"
                  name={field.name}
                  value={formData[field.name] || ""}
                  onChange={handleChange}
                />
              </div>
            ))}

            <div className="module-form-group">
              <label className="module-label">Status</label>

              <select
                className="module-select"
                name="status"
                value={formData.status || "Active"}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="view-user-modal-footer">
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
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
