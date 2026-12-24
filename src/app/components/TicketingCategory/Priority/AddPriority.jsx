
"use client";

import { useState } from "react";

const STORAGE_KEY = "cyradesk_priorities";

const initialForm = {
  priorityName: "",
  responseTime: "",
  resolutionTime: "",
  description: "",
  colorLabel: "#2859B8",
  status: "Active",
};

export default function AddPriority() {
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

    if (!form.priorityName.trim()) {
      alert("Please enter the priority name.");
      return;
    }

    try {
      const savedPriorities = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const newPriority = {
        id: Date.now(),
        priorityName: form.priorityName.trim(),
        responseTime: form.responseTime,
        resolutionTime: form.resolutionTime,
        description: form.description.trim(),
        colorLabel: form.colorLabel,
        status: form.status,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...savedPriorities, newPriority])
      );

      alert("Priority added successfully!");
      handleReset();
    } catch (error) {
      console.error("Unable to save priority:", error);
      alert("Unable to save priority. Please try again.");
    }
  };

  return (
    <div className="module-container">
      <header className="module-page-header">
        <h1>Add Priority</h1>
        <p>
          Create and manage priority information in your ticketing workspace.
        </p>
      </header>

      <form className="module-card add-priority-card" onSubmit={handleSubmit}>
        <div className="module-card-header">
          <h2>Priority Information</h2>
          <p>Enter the priority details below.</p>
        </div>

        <div className="module-form-grid add-priority-grid">
          <div className="module-form-group">
            <label htmlFor="priorityName" className="module-label">
              Priority Name <span className="module-required">*</span>
            </label>
            <input
              id="priorityName"
              type="text"
              name="priorityName"
              className="module-input"
              placeholder="e.g. High"
              value={form.priorityName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label htmlFor="responseTime" className="module-label">
              Response Time
            </label>
            <input
              id="responseTime"
              type="text"
              name="responseTime"
              className="module-input"
              placeholder="e.g. 1 Hour"
              value={form.responseTime}
              onChange={handleChange}
            />
          </div>

          <div className="module-form-group">
            <label htmlFor="resolutionTime" className="module-label">
              Resolution Time
            </label>
            <input
              id="resolutionTime"
              type="text"
              name="resolutionTime"
              className="module-input"
              placeholder="e.g. 4 Hours"
              value={form.resolutionTime}
              onChange={handleChange}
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

          <div className="module-form-group add-priority-full-width">
            <label htmlFor="description" className="module-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              className="module-textarea"
              placeholder="Describe when this priority should be assigned..."
              rows={4}
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="module-form-group add-priority-full-width">
            <label htmlFor="colorLabel" className="module-label">
              Color Label
            </label>

            <div className="add-priority-color-wrapper">
              <input
                id="colorLabel"
                type="color"
                name="colorLabel"
                value={form.colorLabel}
                onChange={handleChange}
                className="add-priority-color-picker"
              />

              <span className="add-priority-color-code">
                {form.colorLabel.toUpperCase()}
              </span>

              <div
                className="add-priority-color-preview"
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
