
"use client";

import { useState } from "react";

const STORAGE_KEY = "cyradesk_impacts";

const initialForm = {
  impactName: "",
  status: "Active",
};

export default function AddImpact() {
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

    const newImpact = {
      id: Date.now(),
      impactName: form.impactName.trim(),
      status: form.status,
      createdAt: new Date().toISOString(),
    };

    try {
      const savedImpacts = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      if (!Array.isArray(savedImpacts)) {
        throw new Error("Invalid impact data");
      }

      savedImpacts.push(newImpact);

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedImpacts)
      );

      alert("Impact added successfully!");
      handleReset();
    } catch (error) {
      console.error("Unable to save impact:", error);
      alert("Unable to save impact. Please try again.");
    }
  };

  return (
    <div className="module-container">
      <header className="module-page-header">
        <h1>Add Impact</h1>
        <p>
          Create and manage impact information in your ticketing workspace.
        </p>
      </header>

      <form className="module-card add-impact-card" onSubmit={handleSubmit}>
        <div className="module-card-header">
          <h2>Impact Information</h2>
          <p>Enter the impact details below.</p>
        </div>

        <div className="module-form-grid add-impact-grid">
          <div className="module-form-group">
            <label htmlFor="impactName" className="module-label">
              Impact Name <span className="module-required">*</span>
            </label>

            <input
              type="text"
              id="impactName"
              name="impactName"
              className="module-input"
              placeholder="e.g. Single User, Multiple Users, Department, Entire Organization"
              value={form.impactName}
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
