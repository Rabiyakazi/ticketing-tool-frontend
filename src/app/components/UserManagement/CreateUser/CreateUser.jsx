
"use client";

import { useEffect, useState } from "react";

import UserFormFields from "./molecules/UserFormFields";
import UserFormActions from "./molecules/UserFormActions";

const STORAGE_KEYS = {
  users: "cyradesk_users",
  roles: "cyradesk_roles",
  branches: "cyradesk_branches",
  designations: "cyradesk_designations",
  departments: "cyradesk_departments",
};

const initialForm = {
  employeeId: "",
  email: "",
  name: "",
  mobileNo: "",
  roleId: "",
  location: "",
  branchId: "",
  designationId: "",
  reportingManagerId: "",
  managerEmail: "",
  username: "",
  departmentId: "",
  password: "",
  confirmPassword: "",
  status: "Active",
};

export default function CreateUser() {
  const [form, setForm] = useState(initialForm);

  const [roles, setRoles] = useState([]);
  const [branches, setBranches] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    try {
      const readList = (key) => {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(data) ? data : [];
      };

      setRoles(readList(STORAGE_KEYS.roles));
      setBranches(readList(STORAGE_KEYS.branches));
      setDesignations(readList(STORAGE_KEYS.designations));
      setDepartments(readList(STORAGE_KEYS.departments));
      setUsers(readList(STORAGE_KEYS.users));
    } catch (error) {
      console.error("Unable to load user management data:", error);
    }
  }, []);

  const isActive = (item) =>
    !item.status || item.status === "Active";

  const getName = (item) =>
    item.name ||
    item.fullName ||
    `${item.firstName || ""} ${item.lastName || ""}`.trim() ||
    item.email ||
    "Unnamed User";

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "reportingManagerId") {
      const manager = users.find(
        (user) => String(user.id) === value
      );

      setForm((prev) => ({
        ...prev,
        reportingManagerId: value,
        managerEmail: manager?.email || "",
      }));

      return;
    }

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

    if (form.password !== form.confirmPassword) {
      alert("Password and Confirm Password do not match.");
      return;
    }

    const duplicateEmployeeId = users.some(
      (user) =>
        user.employeeId?.toLowerCase() ===
        form.employeeId.trim().toLowerCase()
    );

    const duplicateEmail = users.some(
      (user) =>
        user.email?.toLowerCase() ===
        form.email.trim().toLowerCase()
    );

    const duplicateUsername = users.some(
      (user) =>
        user.username?.toLowerCase() ===
        form.username.trim().toLowerCase()
    );

    if (duplicateEmployeeId) {
      alert("This Employee ID already exists.");
      return;
    }

    if (duplicateEmail) {
      alert("This Email already exists.");
      return;
    }

    if (duplicateUsername) {
      alert("This Username already exists.");
      return;
    }

    const selectedRole = roles.find(
      (item) => String(item.id) === form.roleId
    );

    const selectedBranch = branches.find(
      (item) => String(item.id) === form.branchId
    );

    const selectedDesignation = designations.find(
      (item) => String(item.id) === form.designationId
    );

    const selectedDepartment = departments.find(
      (item) => String(item.id) === form.departmentId
    );

    const selectedManager = users.find(
      (item) => String(item.id) === form.reportingManagerId
    );

    const newUser = {
      id: Date.now(),
      employeeId: form.employeeId.trim(),
      email: form.email.trim(),
      name: form.name.trim(),
      mobileNo: form.mobileNo.trim(),

      roleId: form.roleId,
      roleName: selectedRole?.roleName || "",

      location: form.location.trim(),

      branchId: form.branchId,
      branchName: selectedBranch?.branchName || "",

      designationId: form.designationId,
      designationName:
        selectedDesignation?.designationName || "",

      reportingManagerId: form.reportingManagerId,
      reportingManagerName: selectedManager
        ? getName(selectedManager)
        : "",
      managerEmail: form.managerEmail,

      username: form.username.trim(),

      departmentId: form.departmentId,
      departmentName:
        selectedDepartment?.departmentName || "",

      status: form.status,
      createdAt: new Date().toISOString(),
    };

    try {
      const savedUsers = JSON.parse(
        localStorage.getItem(STORAGE_KEYS.users) || "[]"
      );

      if (!Array.isArray(savedUsers)) {
        throw new Error("Invalid user data");
      }

      savedUsers.push(newUser);

      localStorage.setItem(
        STORAGE_KEYS.users,
        JSON.stringify(savedUsers)
      );

      setUsers(savedUsers);

      alert("User created successfully!");
      handleReset();
    } catch (error) {
      alert("Unable to create user. Please try again.");
    }
  };

  const activeRoles = roles.filter(isActive);
  const activeBranches = branches.filter(isActive);
  const activeDesignations = designations.filter(isActive);
  const activeDepartments = departments.filter(isActive);

  const activeManagers = users.filter(
    (user) => isActive(user) && user.status !== "Inactive"
  );

  return (
    <div className="module-container">
      <header className="module-page-header">
        <h1>Create User</h1>
        <p>Add a user to the client support workspace.</p>
      </header>

      <div className="module-card">
        <div className="module-card-header">
          <h2>User Information</h2>
          <p>
            Enter the employee details below to create a new user.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <UserFormFields
            form={form}
            handleChange={handleChange}
            activeRoles={activeRoles}
            activeBranches={activeBranches}
            activeDesignations={activeDesignations}
            activeDepartments={activeDepartments}
            activeManagers={activeManagers}
            getName={getName}
          />

          <UserFormActions handleReset={handleReset} />
        </form>
      </div>
    </div>
  );
}
