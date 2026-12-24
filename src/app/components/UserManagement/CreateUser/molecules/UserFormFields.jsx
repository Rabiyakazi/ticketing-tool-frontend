
"use client";

export default function UserFormFields({
  form,
  handleChange,
  activeRoles,
  activeBranches,
  activeDesignations,
  activeDepartments,
  activeManagers,
  getName,
}) {
  return (
    <div className="module-form-grid">
      <div className="module-form-group">
        <label className="module-label" htmlFor="employeeId">
          Employee ID <span className="module-required">*</span>
        </label>
        <input
          className="module-input"
          id="employeeId"
          name="employeeId"
          type="text"
          placeholder="e.g. EMP001"
          value={form.employeeId}
          onChange={handleChange}
          required
        />
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="email">
          Email <span className="module-required">*</span>
        </label>
        <input
          className="module-input"
          id="email"
          name="email"
          type="email"
          placeholder="e.g. employee@company.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="name">
          Name <span className="module-required">*</span>
        </label>
        <input
          className="module-input"
          id="name"
          name="name"
          type="text"
          placeholder="Enter employee name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="mobileNo">
          Mobile No <span className="module-required">*</span>
        </label>
        <input
          className="module-input"
          id="mobileNo"
          name="mobileNo"
          type="tel"
          placeholder="e.g. +91 98765 43210"
          value={form.mobileNo}
          onChange={handleChange}
          required
        />
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="roleId">
          Role <span className="module-required">*</span>
        </label>
        <select
          className="module-select"
          id="roleId"
          name="roleId"
          value={form.roleId}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Role --</option>
          {activeRoles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.roleName}
            </option>
          ))}
        </select>

        {activeRoles.length === 0 && (
          <small className="module-helper-text">
            No active roles available. Add a role first.
          </small>
        )}
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="location">
          Location <span className="module-required">*</span>
        </label>
        <input
          className="module-input"
          id="location"
          name="location"
          type="text"
          placeholder="e.g. Bengaluru"
          value={form.location}
          onChange={handleChange}
          required
        />
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="branchId">
          Branch <span className="module-required">*</span>
        </label>
        <select
          className="module-select"
          id="branchId"
          name="branchId"
          value={form.branchId}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Branch --</option>
          {activeBranches.map((branch) => (
            <option key={branch.id} value={branch.id}>
              {branch.branchName}
            </option>
          ))}
        </select>

        {activeBranches.length === 0 && (
          <small className="module-helper-text">
            No active branches available. Add a branch first.
          </small>
        )}
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="designationId">
          Designation <span className="module-required">*</span>
        </label>
        <select
          className="module-select"
          id="designationId"
          name="designationId"
          value={form.designationId}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Designation --</option>
          {activeDesignations.map((designation) => (
            <option key={designation.id} value={designation.id}>
              {designation.designationName}
            </option>
          ))}
        </select>

        {activeDesignations.length === 0 && (
          <small className="module-helper-text">
            No active designations available. Add a designation first.
          </small>
        )}
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="reportingManagerId">
          Reporting Manager
        </label>
        <select
          className="module-select"
          id="reportingManagerId"
          name="reportingManagerId"
          value={form.reportingManagerId}
          onChange={handleChange}
        >
          <option value="">-- Select Manager --</option>
          {activeManagers.map((manager) => (
            <option key={manager.id} value={manager.id}>
              {getName(manager)}
            </option>
          ))}
        </select>

        {activeManagers.length === 0 && (
          <small className="module-helper-text">
            No existing users available as managers.
          </small>
        )}
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="managerEmail">
          Manager Email
        </label>
        <input
          className="module-input"
          id="managerEmail"
          name="managerEmail"
          type="email"
          placeholder="Manager email"
          value={form.managerEmail}
          readOnly
        />
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="username">
          Username <span className="module-required">*</span>
        </label>
        <input
          className="module-input"
          id="username"
          name="username"
          type="text"
          placeholder="e.g. john.doe"
          value={form.username}
          onChange={handleChange}
          required
        />
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="departmentId">
          Department <span className="module-required">*</span>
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
          {activeDepartments.map((department) => (
            <option key={department.id} value={department.id}>
              {department.departmentName}
            </option>
          ))}
        </select>

        {activeDepartments.length === 0 && (
          <small className="module-helper-text">
            No active departments available. Add a department first.
          </small>
        )}
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="password">
          Password <span className="module-required">*</span>
        </label>
        <input
          className="module-input"
          id="password"
          name="password"
          type="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          autoComplete="new-password"
          required
        />
      </div>

      <div className="module-form-group">
        <label className="module-label" htmlFor="confirmPassword">
          Confirm Password <span className="module-required">*</span>
        </label>
        <input
          className="module-input"
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          placeholder="Re-enter password"
          value={form.confirmPassword}
          onChange={handleChange}
          autoComplete="new-password"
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
          value={form.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
    </div>
  );
}
