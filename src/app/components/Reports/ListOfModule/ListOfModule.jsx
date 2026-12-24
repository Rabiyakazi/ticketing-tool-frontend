
"use client";

import { useEffect, useMemo, useState } from "react";

import ModuleTable from "./molecules/ModuleTable";
import ModulePagination from "./molecules/ModulePagination";
import ModuleDetailsModal from "./molecules/ModuleDetailsModal";
import ModuleEditModal from "./molecules/ModuleEditModal";

const STORAGE_KEY = "cyradesk_modules";
const PAGE_SIZE = 10;

const emptyForm = {
  moduleName: "",
  status: "Active",
};

export default function ListOfModule() {
  const [modules, setModules] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedModule, setSelectedModule] = useState(null);
  const [editingModule, setEditingModule] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];

      setModules(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error("Unable to load modules:", error);
      setModules([]);
    }
  }, []);

  const getModuleName = (module) =>
    module.moduleName || module.name || module.title || "-";

  const getStatus = (module) => module.status || "Inactive";

  const getStatusClass = (status) =>
    String(status).toLowerCase() === "active"
      ? "module-status module-status-active"
      : "module-status module-status-inactive";

  const totalPages = Math.max(
    1,
    Math.ceil(modules.length / PAGE_SIZE)
  );

  const currentModules = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return modules.slice(startIndex, startIndex + PAGE_SIZE);
  }, [modules, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex =
    modules.length === 0
      ? 0
      : (currentPage - 1) * PAGE_SIZE + 1;

  const endIndex = Math.min(
    currentPage * PAGE_SIZE,
    modules.length
  );

  const openEdit = (module, index) => {
    setEditingModule({ module, index });

    setFormData({
      moduleName:
        getModuleName(module) === "-"
          ? ""
          : getModuleName(module),
      status: getStatus(module),
    });
  };

  const closeEdit = () => {
    setEditingModule(null);
    setFormData(emptyForm);
  };

  const handleUpdate = (event) => {
    event.preventDefault();

    if (!formData.moduleName.trim()) {
      alert("Please enter the module name.");
      return;
    }

    if (!editingModule) return;

    const updatedModules = [...modules];

    updatedModules[editingModule.index] = {
      ...editingModule.module,
      moduleName: formData.moduleName.trim(),
      status: formData.status,
    };

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedModules)
      );

      setModules(updatedModules);

      if (selectedModule === editingModule.module) {
        setSelectedModule(
          updatedModules[editingModule.index]
        );
      }

      closeEdit();
    } catch (error) {
      console.error("Unable to update module:", error);
      alert("Unable to update module. Please try again.");
    }
  };

  const handleDelete = (moduleToDelete) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${getModuleName(moduleToDelete)}"?`
    );

    if (!confirmed) return;

    const updatedModules = modules.filter((module) => {
      if (module === moduleToDelete) return false;

      if (
        moduleToDelete.id !== undefined &&
        module.id === moduleToDelete.id
      ) {
        return false;
      }

      if (
        moduleToDelete.moduleId !== undefined &&
        module.moduleId === moduleToDelete.moduleId
      ) {
        return false;
      }

      return true;
    });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedModules)
      );

      setModules(updatedModules);

      if (selectedModule === moduleToDelete) {
        setSelectedModule(null);
      }

      if (editingModule?.module === moduleToDelete) {
        closeEdit();
      }
    } catch (error) {
      console.error("Unable to delete module:", error);
      alert("Unable to delete module. Please try again.");
    }
  };

  return (
    <div className="module-container">
      <div className="module-page-header status-page-header">
        <div>
          <h1>List of Module</h1>
          <p>View and manage saved modules.</p>
        </div>

        <span className="status-total-count">
          Total Modules: {modules.length}
        </span>
      </div>

      <div className="module-card">
        <ModuleTable
          currentModules={currentModules}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          getModuleName={getModuleName}
          getStatus={getStatus}
          getStatusClass={getStatusClass}
          handleView={setSelectedModule}
          handleEdit={openEdit}
          handleDelete={handleDelete}
        />

        <ModulePagination
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          endIndex={endIndex}
          totalItems={modules.length}
          onPageChange={setCurrentPage}
        />
      </div>

      <ModuleDetailsModal
        module={selectedModule}
        onClose={() => setSelectedModule(null)}
        getModuleName={getModuleName}
        getStatus={getStatus}
      />

      <ModuleEditModal
        editingModule={editingModule}
        formData={formData}
        setFormData={setFormData}
        onClose={closeEdit}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
