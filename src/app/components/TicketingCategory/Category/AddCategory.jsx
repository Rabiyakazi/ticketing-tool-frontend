
"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "cyradesk_categories";
const DEPARTMENT_KEY = "cyradesk_departments";

const initialForm = {
  categoryName: "",
  subCategory: "",
  departmentId: "",
  description: "",
  status: "Active",
};

export default function AddCategory() {
  const [form, setForm] = useState(initialForm);
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    try {
      const savedDepartments = JSON.parse(
        localStorage.getItem(DEPARTMENT_KEY) || "[]"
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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setForm(initialForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.categoryName.trim()) {
      alert("Please enter the category name.");
      return;
    }

    if (!form.departmentId) {
      alert("Please select an assigned department.");
      return;
    }

    const selectedDepartment = departments.find(
      (department) => String(department.id) === form.departmentId
    );

    if (!selectedDepartment) {
      alert("Selected department was not found. Please select again.");
      return;
    }

    try {
      const savedCategories = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const newCategory = {
        id: Date.now(),
        categoryName: form.categoryName.trim(),
        subCategory: form.subCategory.trim(),
        departmentId: selectedDepartment.id,
        departmentName: selectedDepartment.departmentName,
        description: form.description.trim(),
        status: form.status,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...savedCategories, newCategory])
      );

      alert("Category added successfully!");
      handleReset();
    } catch (error) {
      console.error("Unable to save category:", error);
      alert("Unable to save category. Please try again.");
    }
  };

  return (
    <section className="module-container">
      <header className="module-page-header">
        <h1>Add Category</h1>
        <p>
          Create and manage category information in your ticketing workspace.
        </p>
      </header>

      <form className="module-card" onSubmit={handleSubmit}>
        <div className="module-card-header">
          <h2>Category Information</h2>
          <p>Enter the details below to create a category.</p>
        </div>

        <div className="module-form-grid add-category-grid">
          <div className="module-form-group">
            <label className="module-label" htmlFor="categoryName">
              Category Name <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="categoryName"
              type="text"
              name="categoryName"
              placeholder="e.g. IT Support"
              value={form.categoryName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="subCategory">
              Sub Category <span className="add-category-optional">(Optional)</span>
            </label>
            <input
              className="module-input"
              id="subCategory"
              type="text"
              name="subCategory"
              placeholder="e.g. Hardware Support"
              value={form.subCategory}
              onChange={handleChange}
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="departmentId">
              Assigned Department <span className="module-required">*</span>
            </label>
            <select
              className="module-select"
              id="departmentId"
              name="departmentId"
              value={form.departmentId}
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
              <small className="module-helper-text">
                No active departments found. Please add a department first.
              </small>
            )}
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="status">
              Status
            </label>
            <select
              className="module-select"
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="module-form-group add-category-full-width">
            <label className="module-label" htmlFor="description">
              Description
            </label>
            <textarea
              className="module-textarea"
              id="description"
              name="description"
              placeholder="Describe the purpose of this category..."
              rows={4}
              value={form.description}
              onChange={handleChange}
            />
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
            Save
          </button>
        </div>
      </form>
    </section>
  );
}
