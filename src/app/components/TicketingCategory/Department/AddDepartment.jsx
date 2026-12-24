
"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "cyradesk_departments";

const initialFormData = {
  departmentName: "",
  departmentCode: "",
  departmentEmail: "",
  contactNo: "",
  description: "",
  status: "Active",
};

export default function AddDepartment() {
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    const savedDepartments = localStorage.getItem(STORAGE_KEY);

    if (!savedDepartments) return;

    try {
      const departments = JSON.parse(savedDepartments);
      console.log("Saved Departments:", departments);
    } catch {
      console.error("Unable to read saved department data.");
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
      const existingDepartments = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const updatedDepartments = [
        ...existingDepartments,
        {
          ...formData,
          id: Date.now(),
          createdAt: new Date().toISOString(),
        },
      ];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedDepartments)
      );

      alert("Department saved successfully!");
      setFormData(initialFormData);
    } catch (error) {
      console.error("Error saving department:", error);
      alert("Unable to save department. Please try again.");
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
  };

  return (
    <section className="module-container">
      <header className="module-page-header">
        <h1>Add Department</h1>
        <p>
          Create and manage department information in your ticketing workspace.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="module-card">
        <div className="module-card-header">
          <h2>Department Information</h2>
          <p>Enter the details below to create a department.</p>
        </div>

        <div className="module-form-grid add-department-grid">
          <div className="module-form-group">
            <label className="module-label" htmlFor="departmentName">
              Department Name <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="departmentName"
              name="departmentName"
              type="text"
              placeholder="e.g. Human Resources (HR)"
              value={formData.departmentName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="departmentCode">
              Department Code <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="departmentCode"
              name="departmentCode"
              type="text"
              placeholder="e.g. HR001"
              value={formData.departmentCode}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="departmentEmail">
              Department Email <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="departmentEmail"
              name="departmentEmail"
              type="email"
              placeholder="e.g. hr@company.com"
              value={formData.departmentEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="contactNo">
              Contact No <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="contactNo"
              name="contactNo"
              type="tel"
              placeholder="e.g. +91 98765 43210"
              value={formData.contactNo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group add-department-full-width">
            <label className="module-label" htmlFor="description">
              Description
            </label>
            <textarea
              className="module-textarea"
              id="description"
              name="description"
              placeholder="Describe the department's responsibilities..."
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
            Save Department
          </button>
        </div>
      </form>
    </section>
  );
}
