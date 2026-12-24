
"use client";

import { useState } from "react";

const STORAGE_KEY = "cyradesk_statuses";

const initialForm = {
  statusName: "",
  colorLabel: "#2859B8",
  canBeClosed: "Yes",
};

export default function AddStatus() {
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

    if (!form.statusName.trim()) {
      alert("Please enter the status name.");
      return;
    }

    try {
      const savedStatuses = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const newStatus = {
        id: Date.now(),
        statusName: form.statusName.trim(),
        colorLabel: form.colorLabel,
        canBeClosed: form.canBeClosed === "Yes",
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...savedStatuses, newStatus])
      );

      alert("Status added successfully!");
      handleReset();
    } catch (error) {
      console.error("Unable to save status:", error);
      alert("Unable to save status. Please try again.");
    }
  };

  return (
    <div className="module-container">
      <header className="module-page-header">
        <h1>Add Status</h1>
        <p>
          Create and manage status information in your ticketing workspace.
        </p>
      </header>

      <form className="module-card add-status-card" onSubmit={handleSubmit}>
        <div className="module-card-header">
          <h2>Status Information</h2>
          <p>Enter the status details below.</p>
        </div>

        <div className="module-form-grid add-status-grid">
          <div className="module-form-group">
            <label htmlFor="statusName" className="module-label">
              Status Name <span className="module-required">*</span>
            </label>

            <input
              id="statusName"
              type="text"
              name="statusName"
              className="module-input"
              placeholder="e.g. Open"
              value={form.statusName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label htmlFor="canBeClosed" className="module-label">
              Can Be Closed?
            </label>

            <select
              id="canBeClosed"
              name="canBeClosed"
              className="module-select"
              value={form.canBeClosed}
              onChange={handleChange}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="module-form-group add-status-full-width">
            <label htmlFor="colorLabel" className="module-label">
              Color Label
            </label>

            <div className="add-status-color-wrapper">
              <input
                id="colorLabel"
                type="color"
                name="colorLabel"
                value={form.colorLabel}
                onChange={handleChange}
                className="add-status-color-picker"
              />

              <span className="add-status-color-code">
                {form.colorLabel.toUpperCase()}
              </span>

              <div
                className="add-status-color-preview"
                style={{ backgroundColor: form.colorLabel }}
              />
            </div>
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
