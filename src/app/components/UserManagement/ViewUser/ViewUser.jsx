
"use client";

import { useEffect, useMemo, useState } from "react";
import { Users } from "lucide-react";

import UserSearchFilters from "./molecules/UserSearchFilters";
import UserTable from "./molecules/UserTable";
import UserPagination from "./molecules/UserPagination";
import UserDetailsModal from "./molecules/UserDetailsModal";
import UserEditModal from "./molecules/UserEditModal";

const STORAGE_KEY = "cyradesk_users";
const PAGE_SIZE = 10;

export default function ViewUser() {
  const [users, setUsers] = useState([]);

  const [mobileSearch, setMobileSearch] = useState("");
  const [departmentSearch, setDepartmentSearch] = useState("");
  const [emailSearch, setEmailSearch] = useState("");
  const [branchSearch, setBranchSearch] = useState("");

  const [appliedFilters, setAppliedFilters] = useState({
    mobile: "",
    department: "",
    email: "",
    branch: "",
  });

  const [searchApplied, setSearchApplied] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    try {
      const storedUsers = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      setUsers(Array.isArray(storedUsers) ? storedUsers : []);
    } catch {
      setUsers([]);
    }
  }, []);

  const getValue = (value) => {
    if (value === null || value === undefined || value === "") {
      return "—";
    }

    return value;
  };

  const isMatchingUser = (user) => {
    const mobile = String(user.mobileNo || "").toLowerCase();
    const department = String(
      user.departmentName || ""
    ).toLowerCase();
    const email = String(user.email || "").toLowerCase();
    const branch = String(user.branchName || "").toLowerCase();

    return (
      (!appliedFilters.mobile ||
        mobile.includes(appliedFilters.mobile)) &&
      (!appliedFilters.department ||
        department.includes(appliedFilters.department)) &&
      (!appliedFilters.email ||
        email.includes(appliedFilters.email)) &&
      (!appliedFilters.branch ||
        branch.includes(appliedFilters.branch))
    );
  };

  const totalPages = Math.max(
    1,
    Math.ceil(users.length / PAGE_SIZE)
  );

  const paginatedUsers = useMemo(() => {
    return users.slice(
      (currentPage - 1) * PAGE_SIZE,
      currentPage * PAGE_SIZE
    );
  }, [users, currentPage]);

  const matchingCount = useMemo(() => {
    if (!searchApplied) return 0;

    return users.filter(isMatchingUser).length;
  }, [users, appliedFilters, searchApplied]);

  const handleSearch = () => {
    setAppliedFilters({
      mobile: mobileSearch.trim().toLowerCase(),
      department: departmentSearch.trim().toLowerCase(),
      email: emailSearch.trim().toLowerCase(),
      branch: branchSearch.trim().toLowerCase(),
    });

    setSearchApplied(true);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setMobileSearch("");
    setDepartmentSearch("");
    setEmailSearch("");
    setBranchSearch("");

    setAppliedFilters({
      mobile: "",
      department: "",
      email: "",
      branch: "",
    });

    setSearchApplied(false);
    setCurrentPage(1);
  };

  const handleDelete = (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${
        user.name || "this user"
      }?`
    );

    if (!confirmed) return;

    const updatedUsers = users.filter(
      (item) => String(item.id) !== String(user.id)
    );

    setUsers(updatedUsers);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedUsers)
    );

    if (
      selectedUser &&
      String(selectedUser.id) === String(user.id)
    ) {
      setSelectedUser(null);
    }

    const updatedTotalPages = Math.max(
      1,
      Math.ceil(updatedUsers.length / PAGE_SIZE)
    );

    setCurrentPage((page) =>
      Math.min(page, updatedTotalPages)
    );
  };

  const handleEdit = (user) => {
    setEditingUser(user);
  };

  const handleSaveEdit = (updatedUser) => {
    const updatedUsers = users.map((user) =>
      String(user.id) === String(updatedUser.id)
        ? updatedUser
        : user
    );

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedUsers)
    );

    setUsers(updatedUsers);

    if (
      selectedUser &&
      String(selectedUser.id) === String(updatedUser.id)
    ) {
      setSelectedUser(updatedUser);
    }

    setEditingUser(null);
  };

  const userDetails = selectedUser
    ? [
        ["Employee ID", selectedUser.employeeId],
        ["Name", selectedUser.name || selectedUser.fullName],
        ["Username", selectedUser.username],
        ["Mobile No", selectedUser.mobileNo],
        ["Email", selectedUser.email],
        ["Role", selectedUser.roleName || selectedUser.role],
        [
          "Designation",
          selectedUser.designationName ||
            selectedUser.designation,
        ],
        [
          "Department",
          selectedUser.departmentName ||
            selectedUser.department,
        ],
        [
          "Branch",
          selectedUser.branchName || selectedUser.branch,
        ],
        [
          "Reporting Manager",
          selectedUser.reportingManagerName ||
            selectedUser.reportingManager,
        ],
        ["Manager Email", selectedUser.managerEmail],
        ["Location", selectedUser.location],
        ["Status", selectedUser.status],
      ]
    : [];

  return (
    <div className="module-container view-user-page">
      <div className="module-page-header view-user-page-header">
        <div>
          <h1>View User</h1>
          <p>
            View and manage users registered in CyraDesk.
          </p>
        </div>

        <div className="view-user-count">
          <Users size={18} />
          <span>{users.length} Total Users</span>
        </div>
      </div>

      <UserSearchFilters
        mobileSearch={mobileSearch}
        setMobileSearch={setMobileSearch}
        departmentSearch={departmentSearch}
        setDepartmentSearch={setDepartmentSearch}
        emailSearch={emailSearch}
        setEmailSearch={setEmailSearch}
        branchSearch={branchSearch}
        setBranchSearch={setBranchSearch}
        handleSearch={handleSearch}
        handleClearFilters={handleClearFilters}
      />

      <UserTable
        paginatedUsers={paginatedUsers}
        currentPage={currentPage}
        pageSize={PAGE_SIZE}
        searchApplied={searchApplied}
        isMatchingUser={isMatchingUser}
        getValue={getValue}
        handleView={setSelectedUser}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />

      <UserPagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />

      <UserDetailsModal
        selectedUser={selectedUser}
        userDetails={userDetails}
        getValue={getValue}
        onClose={() => setSelectedUser(null)}
      />

      <UserEditModal
        selectedUser={editingUser}
        onSave={handleSaveEdit}
        onClose={() => setEditingUser(null)}
      />
    </div>
  );
}
