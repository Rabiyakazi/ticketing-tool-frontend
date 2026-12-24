
"use client";

import { useState } from "react";

const STORAGE_KEY = "cyradesk_branches";

const initialFormData = {
  branchCode: "",
  state: "",
  branchName: "",
  city: "",
  address: "",
  country: "",
  status: "Active",
};

export default function AddBranch() {
  const [formData, setFormData] = useState(initialFormData);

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
      const existingBranches = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const updatedBranches = [
        ...existingBranches,
        {
          ...formData,
          id: Date.now(),
          createdAt: new Date().toISOString(),
        },
      ];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedBranches)
      );

      alert("Branch saved successfully!");
      setFormData(initialFormData);
    } catch (error) {
      console.error("Error saving branch:", error);
      alert("Unable to save branch. Please try again.");
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
  };

  return (
    <section className="module-container">
      <header className="module-page-header">
        <h1>Add Branch</h1>
        <p>
          Create and manage branch information in your ticketing workspace.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="module-card">
        <div className="module-card-header">
          <h2>Branch Information</h2>
          <p>Enter the details below to create a branch.</p>
        </div>

        <div className="module-form-grid add-branch-grid">
          <div className="module-form-group">
            <label className="module-label" htmlFor="branchCode">
              Branch Code <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="branchCode"
              name="branchCode"
              type="text"
              placeholder="e.g. BLR001"
              value={formData.branchCode}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="state">
              State <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="state"
              name="state"
              type="text"
              placeholder="e.g. Karnataka"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="branchName">
              Branch Name <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="branchName"
              name="branchName"
              type="text"
              placeholder="e.g. Bengaluru Main Branch"
              value={formData.branchName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="city">
              City <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="city"
              name="city"
              type="text"
              placeholder="e.g. Bengaluru"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group add-branch-full-width">
            <label className="module-label" htmlFor="address">
              Address <span className="module-required">*</span>
            </label>
            <textarea
              className="module-textarea"
              id="address"
              name="address"
              placeholder="e.g. 12, MG Road, Near Trinity Metro Station"
              rows={3}
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="module-form-group">
            <label className="module-label" htmlFor="country">
              Country <span className="module-required">*</span>
            </label>
            <input
              className="module-input"
              id="country"
              name="country"
              type="text"
              placeholder="e.g. India"
              value={formData.country}
              onChange={handleChange}
              required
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
            Save Branch
          </button>
        </div>
      </form>
    </section>
  );
}
