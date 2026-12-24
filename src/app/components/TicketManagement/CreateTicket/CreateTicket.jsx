
"use client";

import { useEffect, useMemo, useState } from "react";

import TicketInformationFields from "./molecules/TicketInformationFields";
import RequesterInformationFields from "./molecules/RequesterInformationFields";
import CategorizationImpactFields from "./molecules/CategorizationImpactFields";
import AssignmentWorkflowFields from "./molecules/AssignmentWorkflowFields";
import TicketFormActions from "./molecules/TicketFormActions";

const STORAGE_KEYS = {
  types: "cyradesk_types",
  categories: "cyradesk_categories",
  subCategories: "cyradesk_subcategories",
  priorities: "cyradesk_priorities",
  impacts: "cyradesk_impacts",
  modules: "cyradesk_modules",
  branches: "cyradesk_branches",
  departments: "cyradesk_departments",
  groups: "cyradesk_groups",
  users: "cyradesk_users",
  statuses: "cyradesk_statuses",
  tickets: "cyradesk_tickets",
};

const initialForm = {
  ticketId: "",
  title: "",
  description: "",
  notes: "",
  createdBy: "",
  createdByEmail: "",
  createdDate: "",
  requestedFor: "",
  requestedForId: "",
  designation: "",
  requestedBy: "",
  requestedById: "",
  email: "",
  contactNo: "",
  type: "",
  stepsToReproduce: "",
  expectedOutcome: "",
  actualOutcome: "",
  attachments: [],
  category: "",
  categoryId: "",
  subCategory: "",
  priority: "",
  assetId: "",
  impactLevel: "",
  serviceAffected: "",
  module: "",
  branch: "",
  department: "",
  floorRoomZone: "",
  assignedGroup: "",
  assignedTo: "",
  assignedToId: "",
  assignedDate: "",
  assignedEmail: "",
  requiredByDate: "",
  remarks: "",
  watchers: [],
  source: "Portal",
  relatedTicket: "",
  status: "Open",
};

function getTodayDate() {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function readStorage(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getName(item, keys) {
  for (const key of keys) {
    const value = item?.[key];

    if (value !== undefined && value !== null && String(value).trim()) {
      return String(value).trim();
    }
  }

  return "";
}

function getUserName(user) {
  return getName(user, [
    "name",
    "fullName",
    "employeeName",
    "username",
    "email",
  ]);
}

function getUserId(user) {
  return String(
    user?.id ??
      user?.userId ??
      user?.employeeId ??
      user?.email ??
      getUserName(user)
  );
}

function isActive(item) {
  return String(item?.status ?? "Active").toLowerCase() !== "inactive";
}

function makeOptions(items, nameKeys) {
  return items
    .map((item) => {
      const name = getName(item, nameKeys);

      return name ? { value: name, label: name, item } : null;
    })
    .filter(Boolean);
}

function generateTicketId(tickets) {
  const existingNumbers = tickets
    .map((ticket) => {
      const id = String(
        ticket.ticketNumber || ticket.ticketId || ticket.id || ""
      );

      const match = id.match(/^TKT-(\d+)$/i);

      return match ? Number(match[1]) : 0;
    })
    .filter(Number.isFinite);

  let nextNumber = Math.max(0, ...existingNumbers) + 1;
  let ticketId = `TKT-${String(nextNumber).padStart(4, "0")}`;

  while (
    tickets.some(
      (ticket) =>
        String(ticket.ticketNumber || ticket.ticketId || ticket.id) ===
        ticketId
    )
  ) {
    nextNumber += 1;
    ticketId = `TKT-${String(nextNumber).padStart(4, "0")}`;
  }

  return ticketId;
}

export default function CreateTicket() {
  const [form, setForm] = useState(initialForm);

  const [lists, setLists] = useState({
    types: [],
    categories: [],
    subCategories: [],
    priorities: [],
    impacts: [],
    modules: [],
    branches: [],
    departments: [],
    groups: [],
    users: [],
    statuses: [],
    tickets: [],
  });

  const [loginEmail, setLoginEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    const loaded = {};

    Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
      const records = readStorage(key);

      loaded[name] =
        name === "tickets" ? records : records.filter(isActive);
    });

    setLists(loaded);

    const currentEmail = (
      sessionStorage.getItem("cyradesk_client_user_email") || ""
    )
      .trim()
      .toLowerCase();

    setLoginEmail(currentEmail);

    const loggedInUser = loaded.users.find(
      (user) =>
        String(user.email || "").trim().toLowerCase() === currentEmail
    );

    const today = getTodayDate();
    const ticketId = generateTicketId(loaded.tickets);

    setForm((previous) => ({
      ...previous,
      ticketId,
      createdDate: today,
      createdBy: loggedInUser ? getUserName(loggedInUser) : currentEmail,
      createdByEmail: currentEmail,
      requestedFor: loggedInUser ? getUserName(loggedInUser) : "",
      requestedForId: loggedInUser ? getUserId(loggedInUser) : "",
      requestedBy: loggedInUser ? getUserName(loggedInUser) : "",
      requestedById: loggedInUser ? getUserId(loggedInUser) : "",
      email: loggedInUser?.email || currentEmail,
      contactNo: loggedInUser?.mobileNo || "",
      designation: loggedInUser?.designationName || "",
      department: loggedInUser?.departmentName || "",
      branch: loggedInUser?.branchName || "",
      status: "Open",
    }));
  }, []);

  const options = useMemo(
    () => ({
      types: makeOptions(lists.types, [
        "typeName",
        "name",
        "title",
      ]),

      categories: makeOptions(lists.categories, [
        "categoryName",
        "name",
        "title",
      ]),

      priorities: makeOptions(lists.priorities, [
        "priorityName",
        "name",
        "title",
      ]),

      impacts: makeOptions(lists.impacts, [
        "impactName",
        "name",
        "title",
      ]),

      modules: makeOptions(lists.modules, [
        "moduleName",
        "name",
        "title",
      ]),

      branches: makeOptions(lists.branches, [
        "branchName",
        "name",
        "title",
      ]),

      departments: makeOptions(lists.departments, [
        "departmentName",
        "name",
        "title",
      ]),

      groups: makeOptions(lists.groups, [
        "groupName",
        "name",
        "title",
      ]),

      users: lists.users
        .map((user) => ({
          value: getUserName(user),
          label: getUserName(user),
          item: user,
        }))
        .filter((option) => option.value),
    }),
    [lists]
  );

  const selectedCategory = lists.categories.find(
    (category) =>
      getName(category, ["categoryName", "name", "title"]) ===
      form.category
  );

  const subCategoryOptions = useMemo(() => {
    const separateRecords = lists.subCategories.filter((item) => {
      const categoryId = String(item.categoryId ?? "");
      const categoryName = String(item.categoryName ?? "");
      const selectedId = String(selectedCategory?.id ?? "");

      return (
        (categoryId && selectedId && categoryId === selectedId) ||
        (categoryName && categoryName === form.category)
      );
    });

    if (separateRecords.length) {
      return makeOptions(separateRecords, [
        "subCategoryName",
        "subCategory",
        "name",
        "title",
      ]);
    }

    const legacy =
      selectedCategory?.subCategories ??
      selectedCategory?.subCategory ??
      selectedCategory?.subcategories;

    if (Array.isArray(legacy)) {
      return legacy
        .map((item) => {
          const name =
            typeof item === "string"
              ? item.trim()
              : getName(item, [
                  "subCategoryName",
                  "name",
                  "title",
                ]);

          return { value: name, label: name };
        })
        .filter((item) => item.value);
    }

    if (typeof legacy === "string" && legacy.trim()) {
      return legacy
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => ({
          value: item,
          label: item,
        }));
    }

    return [];
  }, [lists.subCategories, selectedCategory, form.category]);

  const selectedGroup = lists.groups.find(
    (group) =>
      getName(group, ["groupName", "name", "title"]) ===
      form.assignedGroup
  );

  const assignedUserOptions = useMemo(() => {
    const memberIds = Array.isArray(selectedGroup?.memberIds)
      ? selectedGroup.memberIds.map(String)
      : Array.isArray(selectedGroup?.members)
        ? selectedGroup.members.map((member) =>
            typeof member === "object"
              ? String(
                  member.id ??
                    member.userId ??
                    member.employeeId ??
                    member.email ??
                    ""
                )
              : String(member)
          )
        : [];

    if (!memberIds.length) {
      return options.users;
    }

    const matched = lists.users.filter((user) =>
      [
        user.id,
        user.userId,
        user.employeeId,
        user.email,
        user.username,
      ]
        .filter(Boolean)
        .map(String)
        .some((id) => memberIds.includes(id))
    );

    return matched.map((user) => ({
      value: getUserName(user),
      label: getUserName(user),
      item: user,
    }));
  }, [selectedGroup, lists.users, options.users]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => {
      const updated = { ...previous, [name]: value };

      if (name === "category") {
        const category = lists.categories.find(
          (item) =>
            getName(item, ["categoryName", "name", "title"]) === value
        );

        updated.categoryId = category?.id
          ? String(category.id)
          : "";

        updated.subCategory = "";
      }

      if (name === "requestedFor") {
        const user = lists.users.find(
          (item) => getUserName(item) === value
        );

        updated.requestedForId = user ? getUserId(user) : "";
        updated.designation = user?.designationName || "";
      }

      if (name === "requestedBy") {
        const user = lists.users.find(
          (item) => getUserName(item) === value
        );

        updated.requestedById = user ? getUserId(user) : "";
        updated.email = user?.email || "";
        updated.contactNo = user?.mobileNo || "";
      }

      if (name === "assignedGroup") {
        updated.assignedTo = "";
        updated.assignedToId = "";
        updated.assignedEmail = "";
      }

      if (name === "assignedTo") {
        const user = lists.users.find(
          (item) => getUserName(item) === value
        );

        updated.assignedToId = user ? getUserId(user) : "";
        updated.assignedEmail = user?.email || "";
      }

      return updated;
    });
  };

  const handleWatchers = (event) => {
    const selected = Array.from(
      event.target.selectedOptions
    ).map((option) => option.value);

    setForm((previous) => ({
      ...previous,
      watchers: selected,
    }));
  };

  const handleFiles = (event) => {
    const files = Array.from(event.target.files || []);

    setForm((previous) => ({
      ...previous,
      attachments: files.map((file) => file.name),
    }));
  };

  const handleReset = () => {
    const currentUser = lists.users.find(
      (user) =>
        String(user.email || "").trim().toLowerCase() === loginEmail
    );

    setForm({
      ...initialForm,
      ticketId: generateTicketId(
        readStorage(STORAGE_KEYS.tickets)
      ),
      createdDate: getTodayDate(),
      createdBy: currentUser
        ? getUserName(currentUser)
        : loginEmail,
      createdByEmail: loginEmail,
      requestedFor: currentUser
        ? getUserName(currentUser)
        : "",
      requestedForId: currentUser
        ? getUserId(currentUser)
        : "",
      requestedBy: currentUser
        ? getUserName(currentUser)
        : "",
      requestedById: currentUser
        ? getUserId(currentUser)
        : "",
      email: currentUser?.email || loginEmail,
      contactNo: currentUser?.mobileNo || "",
      designation: currentUser?.designationName || "",
      department: currentUser?.departmentName || "",
      branch: currentUser?.branchName || "",
      status: "Open",
    });

    const fileInput = document.getElementById("attachments");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (!form.title.trim() || !form.description.trim()) {
      setMessageType("error");
      setMessage(
        "Please enter the ticket title and description."
      );
      return;
    }

    if (!form.requestedFor) {
      setMessageType("error");
      setMessage(
        "Please select who the ticket is requested for."
      );
      return;
    }

    try {
      const tickets = readStorage(STORAGE_KEYS.tickets);
      const ticketId = generateTicketId(tickets);
      const now = new Date().toISOString();

      const newTicket = {
        ...form,
        ticketId,
        id: ticketId,
        ticketNumber: ticketId,
        status: "Open",
        createdAt: now,
        lastModifiedAt: now,
        source: form.source || "Portal",
        watchers: form.watchers || [],
        approvalRequired: "",
        approverName: "",
        approverEmail: "",
        approvalStatus: "",
      };

      localStorage.setItem(
        STORAGE_KEYS.tickets,
        JSON.stringify([...tickets, newTicket])
      );

      handleReset();

      setMessageType("success");
      setMessage(
        `Ticket ${ticketId} has been created successfully.`
      );
    } catch (error) {
      console.error("Unable to save ticket:", error);

      setMessageType("error");
      setMessage(
        "Unable to save the ticket. Your browser storage may be full."
      );
    }
  };

  const isBug = form.type.trim().toLowerCase() === "bug";

  return (
    <main className="module-container create-ticket-page">
      <div className="module-page-header">
        <div>
          <h1>Create Ticket</h1>
          <p>Create and assign a new support ticket.</p>
        </div>
      </div>

      {message && (
        <div
          className={
            messageType === "error"
              ? "module-error"
              : "module-success"
          }
          role="status"
        >
          {message}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="module-form create-ticket-form"
      >
        <TicketInformationFields
          form={form}
          handleChange={handleChange}
          options={options}
          lists={lists}
          isBug={isBug}
          handleFiles={handleFiles}
        />

        <RequesterInformationFields
          form={form}
          handleChange={handleChange}
          options={options}
        />

        <CategorizationImpactFields
          form={form}
          handleChange={handleChange}
          options={options}
          subCategoryOptions={subCategoryOptions}
        />

        <AssignmentWorkflowFields
          form={form}
          handleChange={handleChange}
          handleWatchers={handleWatchers}
          options={options}
          assignedUserOptions={assignedUserOptions}
        />

        <TicketFormActions handleReset={handleReset} />
      </form>
    </main>
  );
}
