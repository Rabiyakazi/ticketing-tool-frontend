
"use client";

import { useState } from "react";

const STORAGE_KEY = "cyradesk_modules";

const initialForm = {
  moduleName: "",
  status: "Active",
};

export default function AddModule() {
  const [form, setForm] = useState(initialForm);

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

    if (!form.moduleName.trim()) {
      alert("Please enter the module name.");
      return;
    }

    try {
      const savedModules = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const newModule = {
        id: Date.now(),
        moduleName: form.moduleName.trim(),
        status: form.status,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...savedModules, newModule])
      );

      alert("Module added successfully!");
      handleReset();
    } catch (error) {
      console.error("Unable to save module:", error);
      alert("Unable to save module. Please try again.");
    }
  };

  return (
    <div className="module-container">
      <header className="module-page-header">
        <h1>Add Module</h1>
        <p>
          Create and manage module information in your ticketing workspace.
        </p>
      </header>

      <form className="module-card add-module-card" onSubmit={handleSubmit}>
        <div className="module-card-header">
          <h2>Module Information</h2>
          <p>Enter the module details below.</p>
        </div>

        <div className="module-form-grid add-module-grid">
          <div className="module-form-group">
            <label htmlFor="moduleName" className="module-label">
              Module Name <span className="module-required">*</span>
            </label>

            <input
              id="moduleName"
              type="text"
              name="moduleName"
              className="module-input"
              placeholder="e.g. Asset Management"
              value={form.moduleName}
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
