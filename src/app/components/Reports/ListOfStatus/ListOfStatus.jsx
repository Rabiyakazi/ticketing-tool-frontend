
"use client";

import { useEffect, useMemo, useState } from "react";

import StatusTable from "./molecules/StatusTable";
import StatusPagination from "./molecules/StatusPagination";
import StatusDetailsModal from "./molecules/StatusDetailsModal";
import StatusEditModal from "./molecules/StatusEditModal";

const STORAGE_KEY = "cyradesk_statuses";
const PAGE_SIZE = 10;

const emptyForm = {
  statusName: "",
  colorLabel: "#2563eb",
  canBeClosed: "No",
};

export default function ListOfStatus() {
  const [statuses, setStatuses] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [editingStatus, setEditingStatus] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];

      setStatuses(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error("Unable to load statuses:", error);
      setStatuses([]);
    }
  }, []);

  const getStatusName = (status) =>
    status.statusName || status.name || status.title || "-";

  const getColorLabel = (status) =>
    status.colorLabel || status.color || "-";

  const getCanBeClosed = (status) => {
    const value = status.canBeClosed ?? status.can_be_closed;

    if (value === true || String(value).toLowerCase() === "yes") {
      return "Yes";
    }

    if (value === false || String(value).toLowerCase() === "no") {
      return "No";
    }

    return "-";
  };

  const totalPages = Math.max(
    1,
    Math.ceil(statuses.length / PAGE_SIZE)
  );

  const currentStatuses = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return statuses.slice(startIndex, startIndex + PAGE_SIZE);
  }, [statuses, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex =
    statuses.length === 0
      ? 0
      : (currentPage - 1) * PAGE_SIZE + 1;

  const endIndex = Math.min(
    currentPage * PAGE_SIZE,
    statuses.length
  );

  const openEdit = (status, index) => {
    const originalColor = getColorLabel(status);

    setEditingStatus({ status, index });

    setFormData({
      statusName:
        getStatusName(status) === "-"
          ? ""
          : getStatusName(status),

      colorLabel: /^#[0-9A-Fa-f]{6}$/.test(originalColor)
        ? originalColor
        : "#2563eb",

      canBeClosed:
        getCanBeClosed(status) === "-"
          ? "No"
          : getCanBeClosed(status),
    });
  };

  const closeEdit = () => {
    setEditingStatus(null);
    setFormData(emptyForm);
  };

  const handleUpdate = (event) => {
    event.preventDefault();

    if (!formData.statusName.trim()) {
      alert("Please enter the status name.");
      return;
    }

    if (!editingStatus) return;

    const updatedStatuses = [...statuses];

    updatedStatuses[editingStatus.index] = {
      ...editingStatus.status,
      statusName: formData.statusName.trim(),
      colorLabel: formData.colorLabel,
      canBeClosed: formData.canBeClosed,
    };

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedStatuses)
      );

      setStatuses(updatedStatuses);

      if (
        selectedStatus === editingStatus.status
      ) {
        setSelectedStatus(
          updatedStatuses[editingStatus.index]
        );
      }

      closeEdit();
    } catch (error) {
      console.error("Unable to update status:", error);
      alert("Unable to update status. Please try again.");
    }
  };

  const handleDelete = (statusToDelete) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${getStatusName(statusToDelete)}"?`
    );

    if (!confirmed) return;

    const updatedStatuses = statuses.filter((status) => {
      if (status === statusToDelete) return false;

      if (
        statusToDelete.id !== undefined &&
        status.id === statusToDelete.id
      ) {
        return false;
      }

      if (
        statusToDelete.statusId !== undefined &&
        status.statusId === statusToDelete.statusId
      ) {
        return false;
      }

      return true;
    });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedStatuses)
      );

      setStatuses(updatedStatuses);

      if (selectedStatus === statusToDelete) {
        setSelectedStatus(null);
      }
    } catch (error) {
      console.error("Unable to delete status:", error);
      alert("Unable to delete status. Please try again.");
    }
  };

  return (
    <div className="module-container">
      <div className="module-page-header status-page-header">
        <div>
          <h1>List of Status</h1>
          <p>View and manage ticket status records.</p>
        </div>

        <span className="status-total-count">
          Total Statuses: {statuses.length}
        </span>
      </div>

      <div className="module-card">
        <StatusTable
          currentStatuses={currentStatuses}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          getStatusName={getStatusName}
          getColorLabel={getColorLabel}
          getCanBeClosed={getCanBeClosed}
          handleView={setSelectedStatus}
          handleEdit={openEdit}
          handleDelete={handleDelete}
        />

        <StatusPagination
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          endIndex={endIndex}
          totalItems={statuses.length}
          onPageChange={setCurrentPage}
        />
      </div>

      <StatusDetailsModal
        status={selectedStatus}
        onClose={() => setSelectedStatus(null)}
        getStatusName={getStatusName}
        getColorLabel={getColorLabel}
        getCanBeClosed={getCanBeClosed}
      />

      <StatusEditModal
        editingStatus={editingStatus}
        formData={formData}
        setFormData={setFormData}
        onClose={closeEdit}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
