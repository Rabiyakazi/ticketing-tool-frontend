"use client";

import { useEffect, useMemo, useState } from "react";

import RoleTable from "./molecules/RoleTable";
import RolePagination from "./molecules/RolePagination";
import RoleDetailsModal from "./molecules/RoleDetailsModal";
import RoleEditModal from "./molecules/RoleEditModal";

const STORAGE_KEY = "cyradesk_roles";
const ITEMS_PER_PAGE = 10;

const MODULES = [
  "Dashboard",
  "Tickets",
  "Users",
  "Settings",
  "Department",
  "Branch",
  "Designation",
  "Role",
  "Module",
  "Category",
  "Priority",
  "Status",
  "Type",
  "Group",
  "Impact",
  "Approvals",
];

const PERMISSION_KEYS = ["create", "read", "update", "delete"];

const createEmptyPermissions = () =>
  Object.fromEntries(
    MODULES.map((module) => [
      module,
      {
        create: false,
        read: false,
        update: false,
        delete: false,
      },
    ])
  );

const normalizePermissions = (permissions = {}) => {
  const result = createEmptyPermissions();

  MODULES.forEach((module) => {
    const saved = permissions?.[module] || {};

    PERMISSION_KEYS.forEach((key) => {
      const value = saved[key] ?? saved[key.toUpperCase()];

      result[module][key] =
        value === true || value === "true" || value === 1;
    });
  });

  return result;
};

export default function ListOfRole() {
  const [roles, setRoles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedRole, setSelectedRole] = useState(null);
  const [editingRole, setEditingRole] = useState(null);
  const [editingRoleIndex, setEditingRoleIndex] = useState(-1);

  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState(
    createEmptyPermissions()
  );

  const [saving, setSaving] = useState(false);

  // LOAD ROLES
  const loadRoles = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      setRoles(Array.isArray(saved) ? saved : []);
    } catch {
      setRoles([]);
    }
  };

  useEffect(() => {
    loadRoles();
  }, []);

  // ROLE DETAILS
  const getRoleName = (role) =>
    role.roleName || role.name || role.title || "";

  const getDescription = (role) => role.description || "";

  // PERMISSION DETAILS
  const getPermissionRows = (role) => {
    const saved = role.permissions || role.permission || {};

    if (Array.isArray(saved)) {
      return saved.map((item) => ({
        module: item.module || item.moduleName || item.name || "Module",
        values: item,
      }));
    }

    if (saved && typeof saved === "object") {
      return Object.entries(saved).map(([module, values]) => ({
        module,
        values:
          values && typeof values === "object" ? values : {},
      }));
    }

    return [];
  };

  const isAllowed = (values, key) => {
    const value = values?.[key] ?? values?.[key.toUpperCase()];

    return value === true || value === "true" || value === 1;
  };

  const getPermissionSummary = (role) => {
    const rows = getPermissionRows(role);

    const moduleCount = rows.filter((row) =>
      PERMISSION_KEYS.some((key) =>
        isAllowed(row.values, key)
      )
    ).length;

    const permissionCount = rows.reduce(
      (total, row) =>
        total +
        PERMISSION_KEYS.filter((key) =>
          isAllowed(row.values, key)
        ).length,
      0
    );

    return permissionCount
      ? `${moduleCount} modules · ${permissionCount} permissions`
      : "No permissions assigned";
  };

  // CLOSE EDIT MODAL
  const closeEditModal = () => {
    setEditingRole(null);
    setEditingRoleIndex(-1);
    setRoleName("");
    setDescription("");
    setPermissions(createEmptyPermissions());
  };

  // DELETE ROLE
  const handleDelete = (role) => {
    const roleIndex = roles.indexOf(role);

    if (roleIndex === -1) return;

    if (
      !window.confirm(
        `Are you sure you want to delete "${getRoleName(role) || "this role"}"? This action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      if (!Array.isArray(saved)) {
        throw new Error("Invalid role data");
      }

      const updated = saved.filter(
        (_, index) => index !== roleIndex
      );

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setRoles(updated);

      if (selectedRole === role) {
        setSelectedRole(null);
      }

      if (editingRole === role) {
        closeEditModal();
      }
    } catch {
      window.alert("Unable to delete role. Please try again.");
    }
  };

  // OPEN EDIT MODAL
  const openEditModal = (role) => {
    const roleIndex = roles.indexOf(role);

    if (roleIndex === -1) return;

    setEditingRole(role);
    setEditingRoleIndex(roleIndex);

    setRoleName(getRoleName(role));
    setDescription(getDescription(role));

    setPermissions(
      normalizePermissions(
        role.permissions || role.permission || {}
      )
    );
  };

  // CHANGE INDIVIDUAL PERMISSION
  const handlePermissionChange = (module, permission) => {
    setPermissions((previous) => ({
      ...previous,
      [module]: {
        ...previous[module],
        [permission]: !previous[module][permission],
      },
    }));
  };

  // SELECT ALL PERMISSIONS FOR A MODULE
  const handleSelectAll = (module, checked) => {
    setPermissions((previous) => ({
      ...previous,
      [module]: {
        create: checked,
        read: checked,
        update: checked,
        delete: checked,
      },
    }));
  };

  // SAVE EDITED ROLE
  const handleSaveEdit = (event) => {
    event.preventDefault();

    if (!roleName.trim()) {
      window.alert("Please enter a role name.");
      return;
    }

    if (editingRoleIndex < 0) return;

    setSaving(true);

    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      if (
        !Array.isArray(saved) ||
        !saved[editingRoleIndex]
      ) {
        throw new Error("Role not found");
      }

      const updated = saved.map((role, index) => {
        if (index !== editingRoleIndex) {
          return role;
        }

        return {
          ...role,
          roleName: roleName.trim(),
          description: description.trim(),
          permissions,
          updatedAt: new Date().toISOString(),
        };
      });

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setRoles(updated);

      const updatedRole = updated[editingRoleIndex];

      if (selectedRole === editingRole) {
        setSelectedRole(updatedRole);
      }

      closeEditModal();

      window.alert("Role updated successfully.");
    } catch {
      window.alert("Unable to update role. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(roles.length / ITEMS_PER_PAGE)
  );

  const currentRoles = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;

    return roles.slice(
      start,
      start + ITEMS_PER_PAGE
    );
  }, [roles, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className="module-container">
      {/* PAGE HEADER */}
      <div className="module-page-header">
        <div>
          <h1>LIST OF ROLES</h1>
          <p>
            View and manage roles and their assigned permissions.
          </p>
        </div>
      </div>

      {/* ROLE TABLE AND PAGINATION */}
      <div className="module-card list-role-card">
        <RoleTable
          currentRoles={currentRoles}
          currentPage={currentPage}
          itemsPerPage={ITEMS_PER_PAGE}
          getRoleName={getRoleName}
          getDescription={getDescription}
          getPermissionSummary={getPermissionSummary}
          onView={setSelectedRole}
          onEdit={openEditModal}
          onDelete={handleDelete}
        />

        <RolePagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalRoles={roles.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* VIEW ROLE MODAL */}
      <RoleDetailsModal
        selectedRole={selectedRole}
        getRoleName={getRoleName}
        getDescription={getDescription}
        getPermissionRows={getPermissionRows}
        permissionKeys={PERMISSION_KEYS}
        isAllowed={isAllowed}
        onClose={() => setSelectedRole(null)}
      />

      {/* EDIT ROLE MODAL */}
      <RoleEditModal
        editingRole={editingRole}
        roleName={roleName}
        setRoleName={setRoleName}
        description={description}
        setDescription={setDescription}
        permissions={permissions}
        modules={MODULES}
        permissionKeys={PERMISSION_KEYS}
        onPermissionChange={handlePermissionChange}
        onSelectAll={handleSelectAll}
        onClose={closeEditModal}
        onSubmit={handleSaveEdit}
        saving={saving}
      />
    </div>
  );
}