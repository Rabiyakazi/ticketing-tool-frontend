
"use client";

import { useEffect, useMemo, useState } from "react";

import CategoryTable from "./molecules/CategoryTable";
import CategoryPagination from "./molecules/CategoryPagination";
import CategoryViewModal from "./molecules/CategoryViewModal";
import CategoryEditModal from "./molecules/CategoryEditModal";
import CategoryDeleteModal from "./molecules/CategoryDeleteModal";

const STORAGE_KEY = "cyradesk_categories";
const DEPARTMENT_STORAGE_KEY = "cyradesk_departments";
const PAGE_SIZE = 10;

const getCategoryName = (category) =>
  category?.categoryName || category?.name || "";

const getSubcategory = (category) =>
  category?.subCategory || category?.subcategory || "";

const getId = (item) => item?.id ?? item?._id;

const getDepartmentId = (department) =>
  department?.id ?? department?.departmentId ?? department?._id;

const getDepartment = (category, departments = []) => {
  if (category?.departmentName) return category.departmentName;

  const department = departments.find(
    (item) =>
      String(getDepartmentId(item)) ===
      String(category?.departmentId)
  );

  return (
    department?.departmentName ||
    department?.name ||
    category?.department ||
    "-"
  );
};

const getStatus = (category) =>
  String(category?.status || "Active").toLowerCase() === "inactive"
    ? "Inactive"
    : "Active";

const initialFormData = {
  categoryName: "",
  subCategory: "",
  departmentId: "",
  departmentName: "",
  description: "",
  status: "Active",
};

export default function ListOfCategory() {
  const [categories, setCategories] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(-1);

  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    try {
      const savedCategories = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const savedDepartments = JSON.parse(
        localStorage.getItem(DEPARTMENT_STORAGE_KEY) || "[]"
      );

      setCategories(
        Array.isArray(savedCategories) ? savedCategories : []
      );

      setDepartments(
        Array.isArray(savedDepartments) ? savedDepartments : []
      );
    } catch (error) {
      console.error("Unable to load category records:", error);
      setCategories([]);
      setDepartments([]);
    }
  }, []);

  const activeDepartments = useMemo(
    () =>
      departments.filter(
        (department) =>
          String(department?.status || "Active").toLowerCase() ===
          "active"
      ),
    [departments]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(categories.length / PAGE_SIZE)
  );

  const paginatedCategories = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return categories.slice(
      startIndex,
      startIndex + PAGE_SIZE
    );
  }, [categories, currentPage]);

  const firstRecord =
    categories.length === 0
      ? 0
      : (currentPage - 1) * PAGE_SIZE + 1;

  const lastRecord = Math.min(
    currentPage * PAGE_SIZE,
    categories.length
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const saveCategories = (updatedCategories) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedCategories)
      );

      setCategories(updatedCategories);
      return true;
    } catch (error) {
      console.error("Unable to save category records:", error);
      window.alert("Unable to save category records. Please try again.");
      return false;
    }
  };

  const handleView = (category) => {
    setSelectedCategory(category);
    setShowViewModal(true);
  };

  const handleEdit = (category) => {
    const categoryIndex = categories.indexOf(category);

    if (categoryIndex === -1) return;

    setSelectedCategory(category);
    setSelectedCategoryIndex(categoryIndex);

    setFormData({
      categoryName: getCategoryName(category),
      subCategory: getSubcategory(category),
      departmentId: category?.departmentId ?? "",
      departmentName: getDepartment(category, departments),
      description: category?.description || "",
      status: getStatus(category),
    });

    setShowEditModal(true);
  };

  const handleDelete = (category) => {
    setSelectedCategory(category);
    setSelectedCategoryIndex(categories.indexOf(category));
    setShowDeleteModal(true);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    if (name === "departmentId") {
      const selectedDepartment = departments.find(
        (department) =>
          String(getDepartmentId(department)) === String(value)
      );

      setFormData((previous) => ({
        ...previous,
        departmentId: value,
        departmentName:
          selectedDepartment?.departmentName ||
          selectedDepartment?.name ||
          "",
      }));

      return;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleUpdate = (event) => {
    event.preventDefault();

    if (selectedCategoryIndex < 0) return;

    if (!formData.categoryName.trim()) {
      window.alert("Please enter a category name.");
      return;
    }

    const updatedCategories = categories.map((category, index) => {
      if (index !== selectedCategoryIndex) return category;

      return {
        ...category,
        categoryName: formData.categoryName.trim(),
        subCategory: formData.subCategory.trim(),
        departmentId: formData.departmentId,
        departmentName: formData.departmentName,
        description: formData.description.trim(),
        status: formData.status,
        updatedAt: new Date().toISOString(),
      };
    });

    if (saveCategories(updatedCategories)) {
      closeModals();
    }
  };

  const confirmDelete = () => {
    if (selectedCategoryIndex < 0) return;

    const updatedCategories = categories.filter(
      (_, index) => index !== selectedCategoryIndex
    );

    if (saveCategories(updatedCategories)) {
      closeModals();
    }
  };

  const closeModals = () => {
    setShowViewModal(false);
    setShowEditModal(false);
    setShowDeleteModal(false);

    setSelectedCategory(null);
    setSelectedCategoryIndex(-1);
    setFormData(initialFormData);
  };

  return (
    <div className="module-container">
      {/* PAGE HEADER */}
      <div className="module-page-header">
        <div>
          <h1>LIST OF CATEGORY</h1>
          <p>View all categories added to CyraDesk.</p>
        </div>
      </div>

      {/* CATEGORY TABLE */}
      <div className="module-card list-category-card">
        <CategoryTable
          paginatedCategories={paginatedCategories}
          firstRecord={firstRecord}
          departments={departments}
          getCategoryName={getCategoryName}
          getSubcategory={getSubcategory}
          getDepartment={getDepartment}
          getStatus={getStatus}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <CategoryPagination
          currentPage={currentPage}
          totalPages={totalPages}
          firstRecord={firstRecord}
          lastRecord={lastRecord}
          totalCategories={categories.length}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* VIEW MODAL */}
      {showViewModal && (
        <CategoryViewModal
          selectedCategory={selectedCategory}
          getCategoryName={getCategoryName}
          getSubcategory={getSubcategory}
          getDepartment={getDepartment}
          departments={departments}
          getStatus={getStatus}
          onClose={closeModals}
        />
      )}

      {/* EDIT MODAL */}
      <CategoryEditModal
        show={showEditModal}
        formData={formData}
        activeDepartments={activeDepartments}
        getDepartmentId={getDepartmentId}
        onChange={handleFormChange}
        onClose={closeModals}
        onSubmit={handleUpdate}
      />

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <CategoryDeleteModal
          selectedCategory={selectedCategory}
          getCategoryName={getCategoryName}
          onClose={closeModals}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
