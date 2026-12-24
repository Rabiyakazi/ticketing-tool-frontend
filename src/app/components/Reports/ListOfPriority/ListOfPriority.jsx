
"use client";

import { useEffect, useMemo, useState } from "react";

import PriorityTable from "./molecules/PriorityTable";
import PriorityPagination from "./molecules/PriorityPagination";
import PriorityDetailsModal from "./molecules/PriorityDetailsModal";
import PriorityEditModal from "./molecules/PriorityEditModal";
import PriorityDeleteModal from "./molecules/PriorityDeleteModal";

const STORAGE_KEY = "cyradesk_priorities";
const PAGE_SIZE = 10;

const emptyForm = {
  priorityName: "",
  responseTime: "",
  resolutionTime: "",
  colorLabel: "#2563eb",
  description: "",
  status: "Active",
};

export default function ListOfPriority() {
  const [priorities, setPriorities] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedPriority, setSelectedPriority] = useState(null);
  const [editingPriority, setEditingPriority] = useState(null);
  const [deletingPriority, setDeletingPriority] = useState(null);

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setPriorities(Array.isArray(saved) ? saved : []);
    } catch {
      setPriorities([]);
    }
  }, []);

  const getPriorityName = (item) =>
    item.priorityName || item.name || item.title || "—";

  const getResponseTime = (item) =>
    item.responseTime || item.response_time || "—";

  const getResolutionTime = (item) =>
    item.resolutionTime || item.resolution_time || "—";

  const getColorLabel = (item) =>
    item.colorLabel || item.color || "—";

  const getDescription = (item) => item.description || "—";

  const getStatus = (item) => item.status || "Inactive";

  const totalPages = Math.max(
    1,
    Math.ceil(priorities.length / PAGE_SIZE)
  );

  const currentPriorities = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return priorities.slice(start, start + PAGE_SIZE);
  }, [priorities, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex =
    priorities.length === 0
      ? 0
      : (currentPage - 1) * PAGE_SIZE + 1;

  const endIndex = Math.min(
    currentPage * PAGE_SIZE,
    priorities.length
  );

  const saveToStorage = (updated) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setPriorities(updated);
  };

  const openEdit = (priority, index) => {
    setEditingPriority({ priority, index });

    setFormData({
      priorityName:
        getPriorityName(priority) === "—"
          ? ""
          : getPriorityName(priority),

      responseTime:
        getResponseTime(priority) === "—"
          ? ""
          : getResponseTime(priority),

      resolutionTime:
        getResolutionTime(priority) === "—"
          ? ""
          : getResolutionTime(priority),

      colorLabel: /^#[0-9A-Fa-f]{6}$/.test(
        getColorLabel(priority)
      )
        ? getColorLabel(priority)
        : "#2563eb",

      description: priority.description || "",
      status: getStatus(priority),
    });
  };

  const closeEdit = () => {
    setEditingPriority(null);
    setFormData(emptyForm);
  };

  const handleEdit = (e) => {
    e.preventDefault();

    if (!formData.priorityName.trim()) {
      alert("Please enter the priority name.");
      return;
    }

    if (!editingPriority) return;

    const updated = [...priorities];

    updated[editingPriority.index] = {
      ...editingPriority.priority,
      priorityName: formData.priorityName.trim(),
      responseTime: formData.responseTime,
      resolutionTime: formData.resolutionTime,
      colorLabel: formData.colorLabel,
      description: formData.description,
      status: formData.status,
    };

    saveToStorage(updated);
    closeEdit();
  };

  const openDelete = (priority, index) => {
    setDeletingPriority({ priority, index });
  };

  const handleDelete = () => {
    if (!deletingPriority) return;

    const updated = priorities.filter(
      (_, index) => index !== deletingPriority.index
    );

    saveToStorage(updated);
    setDeletingPriority(null);
  };

  return (
    <div className="module-container">
      <div className="module-page-header">
        <h1>List of Priority</h1>
        <p>View and manage all ticket priorities.</p>
      </div>

      <div className="module-card">
        
        <PriorityTable
          currentPriorities={currentPriorities}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          getPriorityName={getPriorityName}
          getResponseTime={getResponseTime}
          getResolutionTime={getResolutionTime}
          getColorLabel={getColorLabel}
          getDescription={getDescription}
          getStatus={getStatus}
          handleView={setSelectedPriority}
          handleEdit={openEdit}
          handleDelete={openDelete}
        />

        <PriorityPagination
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          endIndex={endIndex}
          totalItems={priorities.length}
          onPageChange={setCurrentPage}
        />
      </div>

      <PriorityDetailsModal
        priority={selectedPriority}
        onClose={() => setSelectedPriority(null)}
        getPriorityName={getPriorityName}
        getResponseTime={getResponseTime}
        getResolutionTime={getResolutionTime}
        getColorLabel={getColorLabel}
        getDescription={getDescription}
        getStatus={getStatus}
      />

      <PriorityEditModal
        editingPriority={editingPriority}
        formData={formData}
        setFormData={setFormData}
        onClose={closeEdit}
        onSubmit={handleEdit}
      />

      <PriorityDeleteModal
        deletingPriority={deletingPriority}
        getPriorityName={getPriorityName}
        onClose={() => setDeletingPriority(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
