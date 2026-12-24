"use client";

import { useEffect, useMemo, useState } from "react";

import GroupTable from "./molecules/GroupTable";
import GroupPagination from "./molecules/GroupPagination";
import GroupDetailsModal from "./molecules/GroupDetailsModal";
import GroupEditModal from "./molecules/GroupEditModal";

const GROUPS_KEY = "cyradesk_groups";
const USERS_KEY = "cyradesk_users";
const PAGE_SIZE = 10;

// READ LOCAL STORAGE
function readStorage(key) {
  try {
    const value = localStorage.getItem(key);
    const parsed = value ? JSON.parse(value) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// GROUP HELPERS
function getGroupName(group) {
  return group.groupName || group.name || group.title || "-";
}

function getStatus(group) {
  if (group.status === true) return "Active";
  if (group.status === false) return "Inactive";

  return group.status || "Inactive";
}

// USER HELPERS
function getUserId(user) {
  return user.id ?? user.employeeId ?? user.email ?? "";
}

function getUserName(user) {
  return (
    user.name ||
    user.fullName ||
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    user.username ||
    user.email ||
    "Unnamed User"
  );
}

function getMemberIdentifier(member) {
  if (typeof member === "string" || typeof member === "number") {
    return String(member);
  }

  return String(
    member?.id ||
      member?.userId ||
      member?.employeeId ||
      member?.email ||
      ""
  );
}

// GET GROUP MEMBERS
function getMemberList(group, users) {
  const members = Array.isArray(group.members) ? group.members : [];

  return members.map((member) => {
    if (typeof member === "string" || typeof member === "number") {
      const user = users.find(
        (item) =>
          String(item.id) === String(member) ||
          String(item.employeeId) === String(member) ||
          String(item.email) === String(member)
      );

      return {
        name: user ? getUserName(user) : String(member),
        email: user?.email || "",
      };
    }

    const memberId =
      member?.id || member?.userId || member?.employeeId;

    const user = users.find(
      (item) =>
        memberId &&
        (String(item.id) === String(memberId) ||
          String(item.employeeId) === String(memberId))
    );

    return {
      name:
        member?.name ||
        member?.fullName ||
        member?.username ||
        user?.name ||
        user?.fullName ||
        [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
        user?.username ||
        member?.email ||
        "-",
      email: member?.email || user?.email || "",
    };
  });
}

export default function ListOfGroup() {
  const [groups, setGroups] = useState([]);
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedGroup, setSelectedGroup] = useState(null);
  const [editingGroup, setEditingGroup] = useState(null);

  const [formData, setFormData] = useState({
    groupName: "",
    status: "Active",
    members: [],
  });

  // LOAD GROUPS AND USERS
  useEffect(() => {
    setGroups(readStorage(GROUPS_KEY));
    setUsers(readStorage(USERS_KEY));
  }, []);

  // PREPARE GROUP TABLE DATA
  const groupRows = useMemo(() => {
    return groups.map((group, index) => {
      const members = getMemberList(group, users);

      return {
        ...group,
        originalIndex: index,
        rowId: group.id || group.groupId || index,
        groupName: getGroupName(group),
        members,
        emails:
          members
            .map((member) => member.email)
            .filter(Boolean)
            .join(", ") ||
          group.email ||
          group.emailId ||
          "-",
        displayStatus: getStatus(group),
      };
    });
  }, [groups, users]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(groupRows.length / PAGE_SIZE)
  );

  const paginatedGroups = groupRows.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // CLOSE MODALS
  const closeViewModal = () => {
    setSelectedGroup(null);
  };

  const closeEditModal = () => {
    setEditingGroup(null);
  };

  // OPEN EDIT MODAL
  const handleEdit = (group) => {
    const originalGroup = groups[group.originalIndex];

    const existingMembers = Array.isArray(originalGroup.members)
      ? originalGroup.members
      : [];

    setEditingGroup({
      group: originalGroup,
      index: group.originalIndex,
    });

    setFormData({
      groupName:
        getGroupName(originalGroup) === "-"
          ? ""
          : getGroupName(originalGroup),

      status:
        getStatus(originalGroup) === "-"
          ? "Inactive"
          : getStatus(originalGroup),

      members: existingMembers
        .map(getMemberIdentifier)
        .filter(Boolean),
    });
  };

  // UPDATE GROUP
  const handleUpdate = (event) => {
    event.preventDefault();

    if (!formData.groupName.trim()) {
      alert("Please enter the group name.");
      return;
    }

    if (!editingGroup) return;

    const originalGroup = editingGroup.group;

    const existingMembers = Array.isArray(originalGroup.members)
      ? originalGroup.members
      : [];

    // KEEP EXISTING MEMBER FORMAT WHERE POSSIBLE
    const updatedMembers = formData.members.map((memberId) => {
      const existingMember = existingMembers.find(
        (member) => getMemberIdentifier(member) === String(memberId)
      );

      if (existingMember !== undefined) {
        return existingMember;
      }

      return memberId;
    });

    const updatedGroup = {
      ...originalGroup,
      groupName: formData.groupName.trim(),
      status:
        typeof originalGroup.status === "boolean"
          ? formData.status === "Active"
          : formData.status,
      members: updatedMembers,
    };

    const updatedGroups = [...groups];

    updatedGroups[editingGroup.index] = updatedGroup;

    try {
      localStorage.setItem(
        GROUPS_KEY,
        JSON.stringify(updatedGroups)
      );

      setGroups(updatedGroups);
      setEditingGroup(null);
      setSelectedGroup(null);
    } catch (error) {
      console.error("Unable to update group:", error);
      alert("Unable to update group. Please try again.");
    }
  };

  // DELETE GROUP
  const handleDelete = (groupToDelete) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the group "${groupToDelete.groupName}"?`
    );

    if (!confirmed) return;

    const updatedGroups = groups.filter((group, index) => {
      if (index === groupToDelete.originalIndex) return false;

      if (
        groupToDelete.id !== undefined &&
        group.id === groupToDelete.id
      ) {
        return false;
      }

      if (
        groupToDelete.groupId !== undefined &&
        group.groupId === groupToDelete.groupId
      ) {
        return false;
      }

      return true;
    });

    try {
      localStorage.setItem(
        GROUPS_KEY,
        JSON.stringify(updatedGroups)
      );

      setGroups(updatedGroups);

      if (
        selectedGroup?.originalIndex === groupToDelete.originalIndex
      ) {
        setSelectedGroup(null);
      }

      if (
        editingGroup?.index === groupToDelete.originalIndex
      ) {
        setEditingGroup(null);
      }
    } catch (error) {
      console.error("Unable to delete group:", error);
      alert("Unable to delete group. Please try again.");
    }
  };

  return (
    <div className="module-container">
      {/* PAGE HEADER */}
      <div className="module-page-header status-page-header">
        <div>
          <h1>List of Group</h1>
          <p>View all groups and their assigned members.</p>
        </div>

        <span className="status-total-count">
          Total Groups: {groups.length}
        </span>
      </div>

      {/* GROUP TABLE AND PAGINATION */}
      <div className="module-card">
        <GroupTable
          paginatedGroups={paginatedGroups}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          handleView={setSelectedGroup}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />

        <GroupPagination
          totalItems={groupRows.length}
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* VIEW GROUP MODAL */}
      <GroupDetailsModal
        selectedGroup={selectedGroup}
        onClose={closeViewModal}
      />

      {/* EDIT GROUP MODAL */}
      <GroupEditModal
        editingGroup={editingGroup}
        formData={formData}
        setFormData={setFormData}
        users={users}
        getUserId={getUserId}
        getUserName={getUserName}
        onClose={closeEditModal}
        onSubmit={handleUpdate}
      />
    </div>
  );
}