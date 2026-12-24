
"use client";

import { useEffect, useMemo, useState } from "react";

import DepartmentTable from "./molecules/DepartmentTable";
import DepartmentPagination from "./molecules/DepartmentPagination";
import DepartmentDetailsModal from "./molecules/DepartmentDetailsModal";
import DepartmentEditModal from "./molecules/DepartmentEditModal";

const STORAGE_KEY = "cyradesk_departments";
const ITEMS_PER_PAGE = 10;

const initialFormData = {
  departmentName: "",
  departmentCode: "",
  departmentEmail: "",
  contactNo: "",
  description: "",
  status: "Active",
};

export default function ListOfDepartment() {
  const [departments, setDepartments] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [editForm, setEditForm] = useState(initialFormData);

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = () => {
    try {
      const savedDepartments = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      setDepartments(
        Array.isArray(savedDepartments) ? savedDepartments : []
      );
    } catch {
      setDepartments([]);
    }
  };

  const getDepartmentName = (department) =>
    department?.departmentName ||
    department?.name ||
    department?.department ||
    "";

  const getDepartmentCode = (department) =>
    department?.departmentCode || department?.code || "";

  const getDepartmentEmail = (department) =>
    department?.departmentEmail || department?.email || "";

  const getDepartmentStatus = (department) =>
    department?.status || "";

  const getDepartmentContact = (department) =>
    department?.contactNo ||
    department?.contactNumber ||
    department?.phone ||
    "";

  const isSameDepartment = (first, second) => {
    if (first.id && second.id) {
      return String(first.id) === String(second.id);
    }

    if (first.departmentId && second.departmentId) {
      return String(first.departmentId) === String(second.departmentId);
    }

    return (
      getDepartmentName(first) === getDepartmentName(second) &&
      getDepartmentCode(first) === getDepartmentCode(second) &&
      getDepartmentEmail(first) === getDepartmentEmail(second)
    );
  };

  const closeEdit = () => {
    setEditingDepartment(null);
    setEditForm(initialFormData);
  };

  const handleDelete = (department) => {
    const departmentName =
      getDepartmentName(department) || "this department";

    const confirmed = window.confirm(
      `Are you sure you want to delete "${departmentName}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      const savedDepartments = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const updatedDepartments = Array.isArray(savedDepartments)
        ? savedDepartments.filter(
            (item) => !isSameDepartment(item, department)
          )
        : [];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedDepartments)
      );

      setDepartments(updatedDepartments);

      if (
        selectedDepartment &&
        isSameDepartment(selectedDepartment, department)
      ) {
        setSelectedDepartment(null);
      }

      if (
        editingDepartment &&
        isSameDepartment(editingDepartment, department)
      ) {
        closeEdit();
      }
    } catch {
      window.alert("Unable to delete department. Please try again.");
    }
  };

  const handleEdit = (department) => {
    setEditingDepartment(department);

    setEditForm({
      departmentName: getDepartmentName(department),
      departmentCode: getDepartmentCode(department),
      departmentEmail: getDepartmentEmail(department),
      contactNo: getDepartmentContact(department),
      description: department.description || "",
      status: getDepartmentStatus(department) || "Active",
    });

    setSelectedDepartment(null);
  };

  const handleEditChange = (event) => {
    const { name, value } = event.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleUpdate = (event) => {
    event.preventDefault();

    if (!editingDepartment) return;

    if (
      !editForm.departmentName.trim() ||
      !editForm.departmentCode.trim() ||
      !editForm.departmentEmail.trim() ||
      !editForm.contactNo.trim()
    ) {
      window.alert("Please fill in all required fields.");
      return;
    }

    try {
      const savedDepartments = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      if (!Array.isArray(savedDepartments)) {
        throw new Error("Invalid department data.");
      }

      const updatedDepartments = savedDepartments.map((department) => {
        if (!isSameDepartment(department, editingDepartment)) {
          return department;
        }

        return {
          ...department,
          departmentName: editForm.departmentName.trim(),
          departmentCode: editForm.departmentCode.trim(),
          departmentEmail: editForm.departmentEmail.trim(),
          contactNo: editForm.contactNo.trim(),
          description: editForm.description.trim(),
          status: editForm.status,
          updatedAt: new Date().toISOString(),
        };
      });

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedDepartments)
      );

      setDepartments(updatedDepartments);
      closeEdit();

      window.alert("Department updated successfully!");
    } catch (error) {
      console.error("Error updating department:", error);
      window.alert("Unable to update department. Please try again.");
    }
  };

  const totalPages = Math.max(
    1,
    Math.ceil(departments.length / ITEMS_PER_PAGE)
  );

  const currentDepartments = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return departments.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );
  }, [departments, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className="module-container list-department-page">
      <div className="module-page-header">
        <h1>List of Department</h1>
        <p>View all departments added to CyraDesk.</p>
      </div>

      {/* Department Table and Pagination */}
      <div className="module-card list-department-card">
        <DepartmentTable
          departments={currentDepartments}
          currentPage={currentPage}
          itemsPerPage={ITEMS_PER_PAGE}
          getDepartmentName={getDepartmentName}
          getDepartmentCode={getDepartmentCode}
          getDepartmentEmail={getDepartmentEmail}
          getDepartmentStatus={getDepartmentStatus}
          handleView={setSelectedDepartment}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />

        <DepartmentPagination
          totalDepartments={departments.length}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={ITEMS_PER_PAGE}
          setCurrentPage={setCurrentPage}
        />
      </div>

      <DepartmentDetailsModal
        department={selectedDepartment}
        onClose={() => setSelectedDepartment(null)}
        getDepartmentName={getDepartmentName}
        getDepartmentCode={getDepartmentCode}
        getDepartmentEmail={getDepartmentEmail}
        getDepartmentContact={getDepartmentContact}
        getDepartmentStatus={getDepartmentStatus}
      />

      <DepartmentEditModal
        editingDepartment={editingDepartment}
        editForm={editForm}
        handleEditChange={handleEditChange}
        handleUpdate={handleUpdate}
        onClose={closeEdit}
      />
    </div>
  );
}
