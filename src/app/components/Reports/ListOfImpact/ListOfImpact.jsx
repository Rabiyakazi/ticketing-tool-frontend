"use client";

import { useEffect, useState } from "react";

import ImpactTable from "./molecules/ImpactTable";
import ImpactPagination from "./molecules/ImpactPagination";
import ImpactDetailsModal from "./molecules/ImpactDetailsModal";
import ImpactEditModal from "./molecules/ImpactEditModal";

const STORAGE_KEY = "cyradesk_impacts";
const PAGE_SIZE = 10;

export default function ListOfImpact() {
  const [impacts, setImpacts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImpact, setSelectedImpact] = useState(null);
  const [editingImpact, setEditingImpact] = useState(null);

  const [formData, setFormData] = useState({
    impactName: "",
    status: "Active",
  });

  // LOAD IMPACTS
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];

      setImpacts(Array.isArray(parsed) ? parsed : []);
    } catch {
      setImpacts([]);
    }
  }, []);

  // HELPERS
  function getImpactName(impact) {
    return impact.impactName || impact.name || impact.title || "-";
  }

  function getStatus(impact) {
    if (impact.status === true) return "Active";
    if (impact.status === false) return "Inactive";

    return impact.status || "Inactive";
  }

  // EDIT IMPACT
  function handleEdit(impact, index) {
    setEditingImpact({ impact, index });

    setFormData({
      impactName:
        getImpactName(impact) === "-" ? "" : getImpactName(impact),
      status: getStatus(impact),
    });
  }

  // UPDATE IMPACT
  function handleUpdate(event) {
    event.preventDefault();

    if (!formData.impactName.trim()) {
      alert("Please enter the impact name.");
      return;
    }

    if (!editingImpact) return;

    const updatedImpact = {
      ...editingImpact.impact,
      impactName: formData.impactName.trim(),
      status:
        typeof editingImpact.impact.status === "boolean"
          ? formData.status === "Active"
          : formData.status,
    };

    const updatedImpacts = [...impacts];
    updatedImpacts[editingImpact.index] = updatedImpact;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedImpacts)
      );

      setImpacts(updatedImpacts);

      if (selectedImpact === editingImpact.impact) {
        setSelectedImpact(updatedImpact);
      }

      setEditingImpact(null);
    } catch (error) {
      console.error("Unable to update impact:", error);
      alert("Unable to update impact. Please try again.");
    }
  }

  // DELETE IMPACT
  function handleDelete(impactToDelete) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${getImpactName(impactToDelete)}"?`
    );

    if (!confirmed) return;

    const updatedImpacts = impacts.filter((impact) => {
      if (impact === impactToDelete) return false;

      if (
        impactToDelete.id !== undefined &&
        impact.id === impactToDelete.id
      ) {
        return false;
      }

      if (
        impactToDelete.impactId !== undefined &&
        impact.impactId === impactToDelete.impactId
      ) {
        return false;
      }

      return true;
    });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedImpacts)
      );

      setImpacts(updatedImpacts);

      if (selectedImpact === impactToDelete) {
        setSelectedImpact(null);
      }

      if (editingImpact?.impact === impactToDelete) {
        setEditingImpact(null);
      }
    } catch (error) {
      console.error("Unable to delete impact:", error);
      alert("Unable to delete impact. Please try again.");
    }
  }

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(impacts.length / PAGE_SIZE)
  );

  const paginatedImpacts = impacts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className="module-container">
      {/* PAGE HEADER */}
      <div className="module-page-header status-page-header">
        <div>
          <h1>List of Impact</h1>
          <p>View and manage impact records.</p>
        </div>

        <span className="status-total-count">
          Total Impacts: {impacts.length}
        </span>
      </div>

      {/* IMPACT TABLE AND PAGINATION */}
      <div className="module-card">
        <ImpactTable
          paginatedImpacts={paginatedImpacts}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          getImpactName={getImpactName}
          getStatus={getStatus}
          handleView={setSelectedImpact}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />

        <ImpactPagination
          totalItems={impacts.length}
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* VIEW IMPACT MODAL */}
      <ImpactDetailsModal
        selectedImpact={selectedImpact}
        getImpactName={getImpactName}
        getStatus={getStatus}
        onClose={() => setSelectedImpact(null)}
      />

      {/* EDIT IMPACT MODAL */}
      <ImpactEditModal
        editingImpact={editingImpact}
        formData={formData}
        setFormData={setFormData}
        onClose={() => setEditingImpact(null)}
        onSubmit={handleUpdate}
      />
    </div>
  );
}