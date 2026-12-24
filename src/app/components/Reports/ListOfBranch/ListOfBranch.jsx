
"use client";

import { useEffect, useMemo, useState } from "react";

import BranchTable from "./molecules/BranchTable";
import BranchPagination from "./molecules/BranchPagination";
import BranchDetailsModal from "./molecules/BranchDetailsModal";
import BranchEditModal from "./molecules/BranchEditModal";

const STORAGE_KEY = "cyradesk_branches";
const ITEMS_PER_PAGE = 10;

const initialFormData = {
  branchCode: "",
  state: "",
  branchName: "",
  city: "",
  address: "",
  country: "",
  status: "Active",
};

export default function ListOfBranch() {
  const [branches, setBranches] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [editingBranch, setEditingBranch] = useState(null);
  const [editForm, setEditForm] = useState(initialFormData);

  useEffect(() => {
    loadBranches();
  }, []);

  const loadBranches = () => {
    try {
      const savedBranches = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      setBranches(Array.isArray(savedBranches) ? savedBranches : []);
    } catch {
      setBranches([]);
    }
  };

  const getBranchCode = (branch) =>
    branch.branchCode || branch.code || "";

  const getBranchName = (branch) =>
    branch.branchName || branch.name || branch.branch || "";

  const getState = (branch) => branch.state || "";
  const getCity = (branch) => branch.city || "";
  const getCountry = (branch) => branch.country || "";
  const getStatus = (branch) => branch.status || "";

  const isSameBranch = (first, second) =>
    first === second ||
    (first.id && second.id && first.id === second.id) ||
    (
      !first.id &&
      !second.id &&
      first.branchId &&
      second.branchId &&
      first.branchId === second.branchId
    );

  const handleDelete = (branch) => {
    const branchName = getBranchName(branch) || "this branch";

    const confirmed = window.confirm(
      `Are you sure you want to delete "${branchName}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      const savedBranches = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const updatedBranches = Array.isArray(savedBranches)
        ? savedBranches.filter((item) => !isSameBranch(item, branch))
        : [];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBranches));
      setBranches(updatedBranches);

      if (selectedBranch && isSameBranch(selectedBranch, branch)) {
        setSelectedBranch(null);
      }

      if (editingBranch && isSameBranch(editingBranch, branch)) {
        closeEdit();
      }
    } catch {
      window.alert("Unable to delete branch. Please try again.");
    }
  };

  const handleEdit = (branch) => {
    setEditingBranch(branch);

    setEditForm({
      branchCode: getBranchCode(branch),
      state: getState(branch),
      branchName: getBranchName(branch),
      city: getCity(branch),
      address: branch.address || "",
      country: getCountry(branch),
      status: getStatus(branch) || "Active",
    });

    setSelectedBranch(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const closeEdit = () => {
    setEditingBranch(null);
    setEditForm(initialFormData);
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!editingBranch) return;

    try {
      const savedBranches = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      if (!Array.isArray(savedBranches)) {
        throw new Error("Invalid branch data.");
      }

      let branchFound = false;

      const updatedBranches = savedBranches.map((branch) => {
        if (!isSameBranch(branch, editingBranch)) return branch;

        branchFound = true;

        return {
          ...branch,
          branchCode: editForm.branchCode.trim(),
          state: editForm.state.trim(),
          branchName: editForm.branchName.trim(),
          city: editForm.city.trim(),
          address: editForm.address.trim(),
          country: editForm.country.trim(),
          status: editForm.status,
          updatedAt: new Date().toISOString(),
        };
      });

      if (!branchFound) {
        window.alert("Branch record not found. Please refresh the page.");
        return;
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBranches));
      setBranches(updatedBranches);
      closeEdit();

      window.alert("Branch updated successfully!");
    } catch (error) {
      console.error("Error updating branch:", error);
      window.alert("Unable to update branch. Please try again.");
    }
  };

  const totalPages = Math.max(
    1,
    Math.ceil(branches.length / ITEMS_PER_PAGE)
  );

  const currentBranches = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return branches.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [branches, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className="module-container list-branch-page">
      <div className="module-page-header">
        <h1>List of Branch</h1>
        <p>View all branches added to CyraDesk.</p>
      </div>

      {/* Branch Table and Pagination */}
      <div className="module-card list-branch-card">
        <BranchTable
          currentBranches={currentBranches}
          currentPage={currentPage}
          itemsPerPage={ITEMS_PER_PAGE}
          getBranchCode={getBranchCode}
          getBranchName={getBranchName}
          getState={getState}
          getCity={getCity}
          getCountry={getCountry}
          getStatus={getStatus}
          handleView={setSelectedBranch}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />

        <BranchPagination
          branchesLength={branches.length}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={ITEMS_PER_PAGE}
          setCurrentPage={setCurrentPage}
        />
      </div>

      <BranchDetailsModal
        branch={selectedBranch}
        onClose={() => setSelectedBranch(null)}
        getBranchCode={getBranchCode}
        getBranchName={getBranchName}
        getState={getState}
        getCity={getCity}
        getCountry={getCountry}
        getStatus={getStatus}
      />

      <BranchEditModal
        editingBranch={editingBranch}
        editForm={editForm}
        handleEditChange={handleEditChange}
        handleUpdate={handleUpdate}
        closeEdit={closeEdit}
      />
    </div>
  );
}
