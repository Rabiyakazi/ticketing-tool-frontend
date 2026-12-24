
"use client";

import { useEffect, useState } from "react";

const DEPARTMENT_STORAGE_KEY = "cyradesk_departments";
const DESIGNATION_STORAGE_KEY = "cyradesk_designations";

const initialFormData = {
  designationName: "",
  level: "",
  department: "",
  description: "",
  status: "Active",
};

export default function AddDesignation() {
  const [formData, setFormData] = useState(initialFormData);
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    try {
      const savedDepartments = JSON.parse(
        localStorage.getItem(DEPARTMENT_STORAGE_KEY) || "[]"
      );

      setDepartments(
        savedDepartments.filter(
          (department) => department.status === "Active"
        )
      );
    } catch (error) {
      console.error("Unable to load departments:", error);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      const existingDesignations = JSON.parse(
        localStorage.getItem(DESIGNATION_STORAGE_KEY) || "[]"
      );

      const updatedDesignations = [
        ...existingDesignations,
        {
          ...formData,
          id: Date.now(),
          createdAt: new Date().toISOString(),
        },
      ];

      localStorage.setItem(
        DESIGNATION_STORAGE_KEY,
        JSON.stringify(updatedDesignations)
      );

      alert("Designation saved successfully!");
      setFormData(initialFormData);
    } catch (error) {
      console.error("Error saving designation:", error);
      alert("Unable to save designation. Please try again.");
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
  };

  return (
    <section className="module-container">
      <header className="module-page-header">
        <h1>Add Designation</h1>
        <p>
          Create and manage designation information in your ticketing workspace.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="module-card">
        <div className="module-card-header">
          <h2>Designation Information</h2>
          <p>Enter the details below to create a designation.</p>
        </div>

        <div className="module-form-grid add-designation-grid">
          <div className="module-form-group">
            <label className="module-label" htmlFor="designationName">
              Designation Name <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="designationName"
              name="designationName"
              type="text"
              placeholder="e.g. Software Engineer"
              value={formData.designationName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="level">
              Level <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="level"
              name="level"
              type="text"
              placeholder="e.g. Level 1 / Senior"
              value={formData.level}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="department">
              Department <span className="module-required">*</span>
            </label>
            <select
              className="module-select"
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Department --</option>

              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.departmentName}
                </option>
              ))}
            </select>

            {departments.length === 0 && (
              <p className="module-helper-text">
                No active departments found. Please add a department first.
              </p>
            )}
          </div>

          <div className="module-form-group add-designation-full-width">
            <label className="module-label" htmlFor="description">
              Description
            </label>
            <textarea
              className="module-textarea"
              id="description"
              name="description"
              placeholder="Describe the responsibilities of this designation..."
              rows={4}
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="status">
              Status
            </label>
            <select
              className="module-select"
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="module-actions">
          <button
            type="button"
            className="module-btn module-btn-secondary"
            onClick={handleReset}
          >
            Reset
          </button>

          <button
            type="submit"
            className="module-btn module-btn-primary"
          >
            Save Designation
          </button>
        </div>
      </form>
    </section>
  );
}
