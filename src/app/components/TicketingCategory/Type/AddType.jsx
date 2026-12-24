
"use client";

import { useState } from "react";

const STORAGE_KEY = "cyradesk_types";

const initialForm = {
  typeName: "",
  status: "Active",
};

export default function AddType() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setForm(initialForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newType = {
      id: Date.now(),
      typeName: form.typeName.trim(),
      status: form.status,
      createdAt: new Date().toISOString(),
    };

    try {
      const savedTypes = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      savedTypes.push(newType);

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedTypes)
      );

      alert("Type added successfully!");
      handleReset();
    } catch (error) {
      console.error("Unable to save type:", error);
      alert("Unable to save type. Please try again.");
    }
  };

  return (
    <div className="module-container">
      <header className="module-page-header">
        <h1>Add Type</h1>
        <p>
          Create and manage type information in your ticketing workspace.
        </p>
      </header>

      <form className="module-card add-type-card" onSubmit={handleSubmit}>
        <div className="module-card-header">
          <h2>Type Information</h2>
          <p>Enter the type details below.</p>
        </div>

        <div className="module-form-grid add-type-grid">
          <div className="module-form-group">
            <label htmlFor="typeName" className="module-label">
              Type Name <span className="module-required">*</span>
            </label>

            <input
              type="text"
              id="typeName"
              name="typeName"
              className="module-input"
              placeholder="e.g. Incident"
              value={form.typeName}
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

        <div className="module-actions">
          <button type="submit" className="module-btn module-btn-primary">
            Save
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
