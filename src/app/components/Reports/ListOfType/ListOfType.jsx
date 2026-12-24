"use client";

import { useEffect, useMemo, useState } from "react";

import TypeTable from "./molecules/TypeTable";
import TypePagination from "./molecules/TypePagination";
import TypeDetailsModal from "./molecules/TypeDetailsModal";
import TypeEditModal from "./molecules/TypeEditModal";

const STORAGE_KEY = "cyradesk_types";
const PAGE_SIZE = 10;

export default function ListOfType() {
  const [types, setTypes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedType, setSelectedType] = useState(null);
  const [editingType, setEditingType] = useState(null);

  const [formData, setFormData] = useState({
    typeName: "",
    status: "Active",
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      setTypes(saved ? JSON.parse(saved) : []);
    } catch (error) {
      console.error("Unable to load types:", error);
      setTypes([]);
    }
  }, []);

  const getTypeName = (type) =>
    type.typeName || type.name || type.title || "-";

  const getStatus = (type) => type.status || "Inactive";

  // OPEN EDIT MODAL
  const handleEdit = (type, index) => {
    setEditingType({ type, index });

    setFormData({
      typeName: getTypeName(type) === "-" ? "" : getTypeName(type),
      status: getStatus(type),
    });
  };

  // UPDATE TYPE
  const handleUpdate = (event) => {
    event.preventDefault();

    if (!formData.typeName.trim()) {
      alert("Please enter the type name.");
      return;
    }

    if (!editingType) return;

    const updatedTypes = [...types];

    updatedTypes[editingType.index] = {
      ...editingType.type,
      typeName: formData.typeName.trim(),
      status: formData.status,
    };

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedTypes)
      );

      setTypes(updatedTypes);

      if (selectedType === editingType.type) {
        setSelectedType(updatedTypes[editingType.index]);
      }

      setEditingType(null);
    } catch (error) {
      console.error("Unable to update type:", error);
      alert("Unable to update type. Please try again.");
    }
  };

  // DELETE TYPE
  const handleDelete = (typeToDelete) => {
    const typeName = getTypeName(typeToDelete);

    const confirmed = window.confirm(
      `Are you sure you want to delete "${typeName}"?`
    );

    if (!confirmed) return;

    const updatedTypes = types.filter((type) => {
      if (type === typeToDelete) return false;

      if (
        typeToDelete.id !== undefined &&
        type.id === typeToDelete.id
      ) {
        return false;
      }

      if (
        typeToDelete.typeId !== undefined &&
        type.typeId === typeToDelete.typeId
      ) {
        return false;
      }

      return true;
    });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedTypes)
      );

      setTypes(updatedTypes);

      if (selectedType === typeToDelete) {
        setSelectedType(null);
      }

      if (editingType?.type === typeToDelete) {
        setEditingType(null);
      }
    } catch (error) {
      console.error("Unable to delete type:", error);
      alert("Unable to delete type. Please try again.");
    }
  };

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(types.length / PAGE_SIZE)
  );

  const currentTypes = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return types.slice(startIndex, startIndex + PAGE_SIZE);
  }, [types, currentPage]);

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
          <h1>List of Type</h1>
          <p>View and manage saved ticket types.</p>
        </div>

        <span className="status-total-count">
          Total Types: {types.length}
        </span>
      </div>

      {/* TABLE AND PAGINATION CARD */}
      <div className="module-card">
        <TypeTable
          currentTypes={currentTypes}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          getTypeName={getTypeName}
          getStatus={getStatus}
          handleView={setSelectedType}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />

        <TypePagination
          totalItems={types.length}
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* VIEW TYPE MODAL */}
      <TypeDetailsModal
        selectedType={selectedType}
        getTypeName={getTypeName}
        getStatus={getStatus}
        onClose={() => setSelectedType(null)}
      />

      {/* EDIT TYPE MODAL */}
      <TypeEditModal
        editingType={editingType}
        formData={formData}
        setFormData={setFormData}
        onClose={() => setEditingType(null)}
        onSubmit={handleUpdate}
      />
    </div>
  );
}