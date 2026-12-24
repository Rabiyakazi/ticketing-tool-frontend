
"use client";

import { useEffect, useMemo, useState } from "react";

import DesignationTable from "./molecules/DesignationTable";
import DesignationPagination from "./molecules/DesignationPagination";
import DesignationDetailsModal from "./molecules/DesignationDetailsModal";
import DesignationEditModal from "./molecules/DesignationEditModal";

const STORAGE_KEY = "cyradesk_designations";
const DEPARTMENT_KEY = "cyradesk_departments";
const ITEMS_PER_PAGE = 10;

const initialEditForm = {
  designationName: "",
  level: "",
  department: "",
  description: "",
  status: "Active",
};

export default function ListOfDesignation() {
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDesignation, setSelectedDesignation] = useState(null);
  const [editingDesignation, setEditingDesignation] = useState(null);
  const [editForm, setEditForm] = useState(initialEditForm);

  useEffect(() => {
    try {
      const savedDesignations = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const savedDepartments = JSON.parse(
        localStorage.getItem(DEPARTMENT_KEY) || "[]"
      );

      setDesignations(
        Array.isArray(savedDesignations) ? savedDesignations : []
      );

      setDepartments(
        Array.isArray(savedDepartments) ? savedDepartments : []
      );
    } catch {
      setDesignations([]);
      setDepartments([]);
    }
  }, []);

  const getTitle = (item) =>
    item.designationName ||
    item.designationTitle ||
    item.title ||
    item.name ||
    "";

  const getLevel = (item) =>
    item.level || item.designationLevel || "";

  const getDepartmentId = (item) => {
    if (item.department && typeof item.department === "object") {
      return item.department.id || item.department.departmentId || "";
    }

    return (
      item.department ||
      item.departmentId ||
      item.assignedDepartmentId ||
      ""
    );
  };

  const getDepartment = (item) => {
    const departmentId = getDepartmentId(item);

    const matchedDepartment = departments.find(
      (department) =>
        String(department.id || department.departmentId) ===
        String(departmentId)
    );

    if (matchedDepartment) {
      return (
        matchedDepartment.departmentName ||
        matchedDepartment.name ||
        matchedDepartment.department ||
        ""
      );
    }

    return (
      item.departmentName ||
      item.assignedDepartment ||
      (typeof item.department === "string" ? item.department : "") ||
      item.department?.name ||
      ""
    );
  };

  const getDescription = (item) => item.description || "";

  const getStatus = (item) => item.status || "";

  const getRecordIndex = (records, item) =>
    records.findIndex((record) => {
      if (item.id && record.id) {
        return String(record.id) === String(item.id);
      }

      if (item.designationId && record.designationId) {
        return (
          String(record.designationId) ===
          String(item.designationId)
        );
      }

      return (
        getTitle(record) === getTitle(item) &&
        getLevel(record) === getLevel(item) &&
        String(getDepartmentId(record)) ===
          String(getDepartmentId(item))
      );
    });

  const closeEditModal = () => {
    setEditingDesignation(null);
    setEditForm(initialEditForm);
  };

  const handleDelete = (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${getTitle(item) || "this designation"}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      const savedDesignations = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const records = Array.isArray(savedDesignations)
        ? savedDesignations
        : [];

      const recordIndex = getRecordIndex(records, item);

      if (recordIndex === -1) {
        window.alert("Designation not found. Please refresh the page.");
        return;
      }

      const updatedDesignations = records.filter(
        (_, index) => index !== recordIndex
      );

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedDesignations)
      );

      setDesignations(updatedDesignations);
      setSelectedDesignation(null);

      if (editingDesignation) {
        const editingIndex = getRecordIndex(
          records,
          editingDesignation
        );

        if (editingIndex === recordIndex) {
          closeEditModal();
        }
      }
    } catch {
      window.alert("Unable to delete designation. Please try again.");
    }
  };

  const openEditModal = (item) => {
    setEditingDesignation(item);

    setEditForm({
      designationName: getTitle(item),
      level: getLevel(item),
      department: String(getDepartmentId(item)),
      description: getDescription(item),
      status: getStatus(item) || "Active",
    });

    setSelectedDesignation(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();

    if (!editingDesignation) return;

    if (
      !editForm.designationName.trim() ||
      !editForm.level.trim() ||
      !editForm.department
    ) {
      window.alert("Please fill in all required fields.");
      return;
    }

    try {
      const savedDesignations = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const records = Array.isArray(savedDesignations)
        ? savedDesignations
        : [];

      const recordIndex = getRecordIndex(
        records,
        editingDesignation
      );

      if (recordIndex === -1) {
        window.alert("Designation not found. Please refresh the page.");
        return;
      }

      const updatedRecord = {
        ...records[recordIndex],
        designationName: editForm.designationName.trim(),
        level: editForm.level.trim(),
        department: editForm.department,
        description: editForm.description.trim(),
        status: editForm.status,
        updatedAt: new Date().toISOString(),
      };

      const updatedDesignations = [...records];
      updatedDesignations[recordIndex] = updatedRecord;

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedDesignations)
      );

      setDesignations(updatedDesignations);

      if (selectedDesignation) {
        const selectedIndex = getRecordIndex(
          records,
          selectedDesignation
        );

        if (selectedIndex === recordIndex) {
          setSelectedDesignation(updatedRecord);
        }
      }

      closeEditModal();

      window.alert("Designation updated successfully!");
    } catch (error) {
      console.error("Error updating designation:", error);
      window.alert("Unable to update designation. Please try again.");
    }
  };

  const totalPages = Math.max(
    1,
    Math.ceil(designations.length / ITEMS_PER_PAGE)
  );

  const currentDesignations = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return designations.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );
  }, [designations, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const editDepartmentOptions = departments.filter((department) => {
    const id = String(department.id || department.departmentId || "");

    const isActive =
      String(department.status || "").toLowerCase() === "active";

    return isActive || id === String(editForm.department);
  });

  return (
    <div className="module-container">
      <div className="module-page-header">
        <h1>List of Designation</h1>
        <p>View all designations added to CyraDesk.</p>
      </div>

      {/* Designation Table and Pagination */}
      <div className="module-card list-designation-card">
        <DesignationTable
          designations={currentDesignations}
          currentPage={currentPage}
          itemsPerPage={ITEMS_PER_PAGE}
          getTitle={getTitle}
          getLevel={getLevel}
          getDepartment={getDepartment}
          getDescription={getDescription}
          getStatus={getStatus}
          handleView={setSelectedDesignation}
          handleEdit={openEditModal}
          handleDelete={handleDelete}
        />

        <DesignationPagination
          totalDesignations={designations.length}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={ITEMS_PER_PAGE}
          setCurrentPage={setCurrentPage}
        />
      </div>

      {/* View Designation Modal */}
      <DesignationDetailsModal
        designation={selectedDesignation}
        onClose={() => setSelectedDesignation(null)}
        getTitle={getTitle}
        getLevel={getLevel}
        getDepartment={getDepartment}
        getDescription={getDescription}
        getStatus={getStatus}
      />

      {/* Edit Designation Modal */}
      <DesignationEditModal
        editingDesignation={editingDesignation}
        editForm={editForm}
        editDepartmentOptions={editDepartmentOptions}
        handleEditChange={handleEditChange}
        handleEditSubmit={handleEditSubmit}
        closeEditModal={closeEditModal}
      />
    </div>
  );
}
