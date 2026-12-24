
"use client";

import { Eye, Pencil, Trash2, Users } from "lucide-react";

export default function UserTable({
  paginatedUsers,
  currentPage,
  pageSize,
  searchApplied,
  isMatchingUser,
  getValue,
  handleView,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="module-card view-user-table-card">
      <div className="view-user-table-header">
        <div>
          <h2>User List</h2>
          <p>
            Showing {paginatedUsers.length} users
            {searchApplied && " • Matching users are highlighted"}
          </p>
        </div>
      </div>

      <div className="module-table-wrapper">
        <table className="module-table view-user-table">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Mobile No</th>
              <th>Email</th>
              <th>Role</th>
              <th>Designation</th>
              <th>Department</th>
              <th>Branch</th>
              <th>Reporting Manager</th>
              <th>Manager Email</th>
              <th>Location</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user, index) => {
                const isMatch =
                  searchApplied && isMatchingUser(user);

                return (
                  <tr
                    key={user.id || user.employeeId || index}
                    className={
                      isMatch ? "view-user-match-row" : ""
                    }
                  >
                    <td>
                      {(currentPage - 1) * pageSize + index + 1}
                    </td>

                    <td>{getValue(user.employeeId)}</td>

                    <td className="view-user-name-cell">
                      {getValue(user.name || user.fullName)}
                    </td>

                    <td>{getValue(user.username)}</td>
                    <td>{getValue(user.mobileNo)}</td>
                    <td>{getValue(user.email)}</td>
                    <td>{getValue(user.roleName || user.role)}</td>

                    <td>
                      {getValue(
                        user.designationName || user.designation
                      )}
                    </td>

                    <td>
                      {getValue(
                        user.departmentName || user.department
                      )}
                    </td>

                    <td>
                      {getValue(user.branchName || user.branch)}
                    </td>

                    <td>
                      {getValue(
                        user.reportingManagerName ||
                        user.reportingManager
                      )}
                    </td>

                    <td>{getValue(user.managerEmail)}</td>
                    <td>{getValue(user.location)}</td>

                    <td>
                      <span
                        className={`module-status ${
                          user.status === "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {getValue(user.status)}
                      </span>
                    </td>

                    <td>
                      <div className="view-user-action-buttons">
                        <button
                          type="button"
                          className="view-user-view-button"
                          title="View User"
                          onClick={() => handleView(user)}
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          className="view-user-edit-button"
                          title="Edit User"
                          onClick={() => handleEdit(user)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="view-user-delete-button"
                          title="Delete User"
                          onClick={() => handleDelete(user)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={15} className="view-user-empty-state">
                  <div className="view-user-empty-content">
                    <Users size={32} />
                    <strong>No users available</strong>
                    <span>No users have been created yet.</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
