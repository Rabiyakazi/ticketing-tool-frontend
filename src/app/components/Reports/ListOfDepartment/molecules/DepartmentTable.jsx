
"use client";

import { Eye, Pencil, Trash2, Building2 } from "lucide-react";

export default function DepartmentTable({
  departments,
  currentPage,
  itemsPerPage,
  getDepartmentName,
  getDepartmentCode,
  getDepartmentEmail,
  getDepartmentStatus,
  handleView,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="module-table-wrapper">
      <table className="module-table list-department-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Department Name</th>
            <th>Department Code</th>
            <th>Department Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {departments.length > 0 ? (
            departments.map((department, index) => {
              const status = getDepartmentStatus(department);

              return (
                <tr
                  key={
                    department.id ||
                    department.departmentId ||
                    `${getDepartmentName(department)}-${index}`
                  }
                >
                  <td>
                    {(currentPage - 1) * itemsPerPage + index + 1}
                  </td>

                  <td className="list-department-name">
                    {getDepartmentName(department) || "—"}
                  </td>

                  <td>{getDepartmentCode(department) || "—"}</td>

                  <td>{getDepartmentEmail(department) || "—"}</td>

                  <td>
                    <span
                      className={`module-status ${
                        String(status).toLowerCase() === "active"
                          ? "module-status-active"
                          : "module-status-inactive"
                      }`}
                    >
                      {status || "—"}
                    </span>
                  </td>

                  <td>
                    <div className="list-department-actions">
                      <button
                        type="button"
                        className="list-department-view-button"
                        onClick={() => handleView(department)}
                        title="View department"
                      >
                        <Eye size={15} />
                        View
                      </button>

                      <button
                        type="button"
                        className="list-department-edit-button"
                        onClick={() => handleEdit(department)}
                        title="Edit department"
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                      <button
                        type="button"
                        className="list-department-delete-button"
                        onClick={() => handleDelete(department)}
                        title="Delete department"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="6">
                <div className="module-empty">
                  <Building2 size={28} />
                  <span>No departments found.</span>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
