
"use client";

import { Search, X } from "lucide-react";

export default function UserSearchFilters({
  mobileSearch,
  setMobileSearch,
  departmentSearch,
  setDepartmentSearch,
  emailSearch,
  setEmailSearch,
  branchSearch,
  setBranchSearch,
  handleSearch,
  handleClearFilters,
}) {
  return (
    <div className="module-card view-user-filter-card">
      <div className="module-card-header">
        <h2>Search Users</h2>
        <p>
          Search users using mobile number, department, email or branch.
        </p>
      </div>

      <div className="view-user-filter-grid">
        <div className="module-form-group">
          <label className="module-label" htmlFor="user-mobile-search">
            Mobile Number
          </label>
          <input
            id="user-mobile-search"
            type="text"
            className="module-input"
            placeholder="Enter mobile number"
            value={mobileSearch}
            onChange={(e) => setMobileSearch(e.target.value)}
          />
        </div>

        <div className="module-form-group">
          <label className="module-label" htmlFor="user-department-search">
            Department
          </label>
          <input
            id="user-department-search"
            type="text"
            className="module-input"
            placeholder="Enter department"
            value={departmentSearch}
            onChange={(e) => setDepartmentSearch(e.target.value)}
          />
        </div>

        <div className="module-form-group">
          <label className="module-label" htmlFor="user-email-search">
            Email
          </label>
          <input
            id="user-email-search"
            type="text"
            className="module-input"
            placeholder="Enter email address"
            value={emailSearch}
            onChange={(e) => setEmailSearch(e.target.value)}
          />
        </div>

        <div className="module-form-group">
          <label className="module-label" htmlFor="user-branch-search">
            Branch
          </label>
          <input
            id="user-branch-search"
            type="text"
            className="module-input"
            placeholder="Enter branch"
            value={branchSearch}
            onChange={(e) => setBranchSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="module-actions">
        <button
          type="button"
          className="module-btn module-btn-secondary"
          onClick={handleClearFilters}
        >
          <X size={15} />
          Clear Filters
        </button>

        <button
          type="button"
          className="module-btn module-btn-primary"
          onClick={handleSearch}
        >
          <Search size={15} />
          Search Users
        </button>
      </div>
    </div>
  );
}
