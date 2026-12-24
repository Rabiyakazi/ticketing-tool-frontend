"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function ModuleTable({
  currentModules,
  currentPage,
  pageSize,
  getModuleName,
  getStatus,
  getStatusClass,
  handleView,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="module-table-wrapper">
      <table className="module-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Module Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {currentModules.length > 0 ? (
            currentModules.map((module, index) => {
              const actualIndex = (currentPage - 1) * pageSize + index;

              return (
                <tr
                  key={module.id || module.moduleId || actualIndex}
                >
                  <td>{actualIndex + 1}</td>

                  <td className="module-name-cell">
                    {getModuleName(module)}
                  </td>

                  <td>
                    <span className={getStatusClass(getStatus(module))}>
                      {getStatus(module)}
                    </span>
                  </td>

                  <td>
                    <div className="list-priority-actions">
                      <button
                        type="button"
                        className="list-priority-view-button"
                        onClick={() => handleView(module)}
                      >
                        <Eye size={15} />
                        View
                      </button>

                      <button
                        type="button"
                        className="list-priority-edit-button"
                        onClick={() => handleEdit(module, actualIndex)}
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        className="list-priority-delete-button"
                        onClick={() => handleDelete(module)}
                      >
                        <Trash2 size={15} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="4" className="module-empty">
                No module records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}