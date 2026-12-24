
"use client";

import { useEffect, useMemo, useState } from "react";

import TicketFilters from "./molecules/TicketFilters";
import TicketTable from "./molecules/TicketTable";
import TicketPagination from "./molecules/TicketPagination";
import TicketDetailsModal from "./molecules/TicketDetailsModal";
import TicketEditForm from "./molecules/TicketEditForm";

const PAGE_SIZE = 10;

const STORAGE_KEYS = {
  tickets: "cyradesk_tickets",
  priorities: "cyradesk_priorities",
  statuses: "cyradesk_statuses",
  users: "cyradesk_users",
  types: "cyradesk_types",
  categories: "cyradesk_categories",
  subCategories: "cyradesk_subcategories",
  impacts: "cyradesk_impacts",
  modules: "cyradesk_modules",
  branches: "cyradesk_branches",
  departments: "cyradesk_departments",
  groups: "cyradesk_groups",
};

const EDITABLE_FIELDS = [
  "title", "description", "notes", "requestedFor", "requestedForId",
  "designation", "requestedBy", "requestedById", "email", "contactNo",
  "type", "stepsToReproduce", "expectedOutcome", "actualOutcome",
  "attachments", "category", "categoryId", "subCategory", "priority",
  "assetId", "impactLevel", "serviceAffected", "module", "branch",
  "department", "floorRoomZone", "assignedGroup", "assignedTo",
  "assignedToId", "assignedDate", "assignedEmail", "requiredByDate",
  "remarks", "watchers", "source", "relatedTicket", "status",
];

const INITIAL_FILTERS = {
  startDate: "",
  endDate: "",
  createdBy: "",
  ticketId: "",
  priorityFilter: "All",
  statusFilter: "All",
  approvalFilter: "All",
  assignedFilter: "All",
};

function readStorage(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getValue(item, keys) {
  for (const key of keys) {
    const value = item?.[key];

    if (value !== undefined && value !== null && String(value).trim()) {
      return String(value).trim();
    }
  }

  return "";
}

function getName(item, keys) {
  for (const key of keys) {
    const value = item?.[key];

    if (value && typeof value === "object") {
      const nested = getValue(value, ["name", "fullName", "username", "email"]);
      if (nested) return nested;
    }

    if (value !== undefined && value !== null && String(value).trim()) {
      return String(value).trim();
    }
  }

  return "";
}

function getTicketId(ticket) {
  return getValue(ticket, ["ticketId", "id", "ticketNumber"]) || "—";
}

function getSubject(ticket) {
  return getValue(ticket, ["subject", "title"]) || "—";
}

function getPriority(ticket) {
  return getName(ticket, ["priorityName", "priority"]) || "—";
}

function getTicketStatus(ticket) {
  return getName(ticket, ["statusName", "status", "ticketStatus"]) || "—";
}

function getApprovalStatus(ticket) {
  return getName(ticket, ["approvalStatus"]) || "Pending";
}

function getCreatedBy(ticket) {
  return getName(ticket, ["createdBy", "creatorName"]) || "—";
}

function getAssignedTo(ticket) {
  return getName(ticket, ["assignedTo", "assignedUser", "assignedToName"]) || "—";
}

function getTicketDate(ticket) {
  return getValue(ticket, ["createdDate", "createdAt", "ticketDate"]);
}

function toDateValue(value) {
  if (!value) return "";

  const text = String(value).trim();

  if (/^\d{4}-\d{2}-\d{2}/.test(text)) {
    return text.slice(0, 10);
  }

  const match = text.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);

  if (match) {
    return `${match[3]}-${match[2]}-${match[1]}`;
  }

  const date = new Date(text);

  if (Number.isNaN(date.getTime())) return "";

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function formatDate(value) {
  const dateValue = toDateValue(value);

  if (!dateValue) return "—";

  const [year, month, day] = dateValue.split("-");
  return `${day}-${month}-${year}`;
}

function getOptionName(item, keys) {
  return getName(item, keys);
}

function normalize(value) {
  return String(value ?? "").trim().toLowerCase();
}

function getStatusClass(value) {
  const status = normalize(value);

  if (
    ["approved", "resolved", "closed", "completed"].includes(status)
  ) {
    return "list-tickets-green-badge";
  }

  if (["rejected", "cancelled", "canceled"].includes(status)) {
    return "list-tickets-red-badge";
  }

  if (
    ["pending", "open", "in progress", "in-progress", "on hold"].includes(status)
  ) {
    return "list-tickets-orange-badge";
  }

  return "list-tickets-neutral-badge";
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

function makeOptions(items, keys) {
  return items
    .map((item) => {
      const name = getOptionName(item, keys);
      return name ? { value: name, label: name, item } : null;
    })
    .filter(Boolean);
}

export default function ListOfTickets() {
  const [tickets, setTickets] = useState([]);

  const [lists, setLists] = useState({
    priorities: [],
    statuses: [],
    users: [],
    types: [],
    categories: [],
    subCategories: [],
    impacts: [],
    modules: [],
    branches: [],
    departments: [],
    groups: [],
  });

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [editingTicket, setEditingTicket] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    setTickets(readStorage(STORAGE_KEYS.tickets));

    const loaded = {};

    Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
      if (name === "tickets") return;

      loaded[name] = readStorage(key).filter(
        (item) => normalize(item.status || "Active") !== "inactive"
      );
    });

    setLists(loaded);
  }, []);

  const options = useMemo(() => ({
    types: makeOptions(lists.types, ["typeName", "name", "title"]),
    categories: makeOptions(lists.categories, ["categoryName", "name", "title"]),
    priorities: makeOptions(lists.priorities, ["priorityName", "name", "title"]),
    impacts: makeOptions(lists.impacts, ["impactName", "name", "title"]),
    modules: makeOptions(lists.modules, ["moduleName", "name", "title"]),
    branches: makeOptions(lists.branches, ["branchName", "name", "title"]),
    departments: makeOptions(lists.departments, ["departmentName", "name", "title"]),
    groups: makeOptions(lists.groups, ["groupName", "name", "title"]),
    statuses: makeOptions(lists.statuses, ["statusName", "name", "title"]),
    users: lists.users.map((user) => ({
      value: getUserName(user),
      label: getUserName(user),
      item: user,
    })).filter((user) => user.value),
  }), [lists]);

  const selectedCategory = lists.categories.find(
    (item) =>
      normalize(getOptionName(item, ["categoryName", "name", "title"])) ===
      normalize(editForm?.category)
  );

  const subCategoryOptions = useMemo(() => {
    const categoryId = selectedCategory?.id || selectedCategory?.categoryId;

    const matching = lists.subCategories.filter((item) => {
      const itemCategoryId = item.categoryId;
      const itemCategoryName = item.categoryName;

      return (
        (categoryId && String(itemCategoryId) === String(categoryId)) ||
        normalize(itemCategoryName) === normalize(editForm?.category)
      );
    });

    const source = matching.length
      ? matching
      : selectedCategory?.subCategories ||
        selectedCategory?.subCategory ||
        selectedCategory?.subcategories ||
        [];

    if (Array.isArray(source)) {
      return source.map((item) => {
        const name =
          typeof item === "string"
            ? item
            : getOptionName(item, ["subCategoryName", "name", "title"]);

        return name ? { value: name, label: name } : null;
      }).filter(Boolean);
    }

    if (typeof source === "string") {
      return source.split(",").map((name) => ({
        value: name.trim(),
        label: name.trim(),
      })).filter((item) => item.value);
    }

    return [];
  }, [lists.subCategories, selectedCategory, editForm?.category]);

  const selectedGroup = lists.groups.find(
    (item) =>
      normalize(getOptionName(item, ["groupName", "name", "title"])) ===
      normalize(editForm?.assignedGroup)
  );

  const assignedUserOptions = useMemo(() => {
    if (!selectedGroup) return options.users;

    const members = selectedGroup.memberIds || selectedGroup.members || [];

    if (!Array.isArray(members) || members.length === 0) {
      return options.users;
    }

    const memberIds = members.map((member) =>
      typeof member === "object"
        ? String(member.id ?? member.userId ?? member.employeeId ?? member.email ?? "")
        : String(member)
    );

    return lists.users
      .filter((user) =>
        memberIds.includes(getUserId(user)) ||
        memberIds.includes(getUserName(user))
      )
      .map((user) => ({
        value: getUserName(user),
        label: getUserName(user),
        item: user,
      }));
  }, [lists.users, selectedGroup, options.users]);

  const priorityOptions = useMemo(() => [
    "All",
    ...new Set(tickets.map(getPriority).filter((value) => value !== "—")),
  ], [tickets]);

  const statusOptions = useMemo(() => [
    "All",
    ...new Set(tickets.map(getTicketStatus).filter((value) => value !== "—")),
  ], [tickets]);

  const assignedOptions = useMemo(() => [
    ...new Set(tickets.map(getAssignedTo).filter((value) => value !== "—")),
  ], [tickets]);

  const updateFilter = (name, value) => {
    setFilters((previous) => ({ ...previous, [name]: value }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
  };

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const ticketDate = toDateValue(getTicketDate(ticket));

      if (filters.startDate && ticketDate < filters.startDate) return false;
      if (filters.endDate && ticketDate > filters.endDate) return false;

      if (
        filters.createdBy &&
        !normalize(getCreatedBy(ticket)).includes(normalize(filters.createdBy))
      ) return false;

      if (
        filters.ticketId &&
        !normalize(getTicketId(ticket)).includes(normalize(filters.ticketId))
      ) return false;

      if (
        filters.priorityFilter !== "All" &&
        normalize(getPriority(ticket)) !== normalize(filters.priorityFilter)
      ) return false;

      if (
        filters.statusFilter !== "All" &&
        normalize(getTicketStatus(ticket)) !== normalize(filters.statusFilter)
      ) return false;

      if (
        filters.approvalFilter !== "All" &&
        normalize(getApprovalStatus(ticket)) !== normalize(filters.approvalFilter)
      ) return false;

      if (
        filters.assignedFilter !== "All" &&
        normalize(getAssignedTo(ticket)) !== normalize(filters.assignedFilter)
      ) return false;

      return true;
    });
  }, [tickets, filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTickets.length / PAGE_SIZE)
  );

  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const openEdit = (ticket) => {
    const form = { ...ticket };

    EDITABLE_FIELDS.forEach((field) => {
      if (form[field] === undefined || form[field] === null) {
        form[field] = ["attachments", "watchers"].includes(field) ? [] : "";
      }
    });

    form.ticketId = getTicketId(ticket);
    form.title = ticket.title || ticket.subject || "";
    form.createdBy = getCreatedBy(ticket);
    form.createdByEmail = ticket.createdByEmail || "";
    form.createdDate = toDateValue(
      ticket.createdDate || ticket.createdAt || ticket.ticketDate
    );

    if (!Array.isArray(form.attachments)) form.attachments = [];
    if (!Array.isArray(form.watchers)) form.watchers = [];

    setEditForm(form);
    setEditingTicket(ticket);
    setSelectedTicket(null);
    setMessage("");
  };

  const handleEditChange = (event) => {
    const { name, value } = event.target;

    setEditForm((previous) => {
      const updated = { ...previous, [name]: value };

      if (name === "category") {
        const category = lists.categories.find(
          (item) =>
            normalize(getOptionName(item, ["categoryName", "name", "title"])) ===
            normalize(value)
        );

        updated.categoryId = category?.id || category?.categoryId || "";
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

    setEditForm((previous) => ({
      ...previous,
      watchers: selected,
    }));
  };

  const handleFiles = (event) => {
    const files = Array.from(event.target.files || []);

    setEditForm((previous) => ({
      ...previous,
      attachments: [
        ...(previous.attachments || []),
        ...files.map((file) => file.name),
      ],
    }));

    event.target.value = "";
  };

  const saveEdit = (event) => {
    event.preventDefault();
    setMessage("");

    if (!editForm.title?.trim() || !editForm.description?.trim()) {
      setMessageType("error");
      setMessage("Please enter the ticket title and description.");
      return;
    }

    if (!editForm.requestedFor) {
      setMessageType("error");
      setMessage("Please select who the ticket is requested for.");
      return;
    }

    try {
      const storedTickets = readStorage(STORAGE_KEYS.tickets);

      const index = storedTickets.findIndex(
        (ticket) =>
          ticket === editingTicket ||
          getTicketId(ticket) === getTicketId(editingTicket)
      );

      if (index === -1) {
        throw new Error("Ticket could not be found.");
      }

      const original = storedTickets[index];

      const updatedTicket = {
        ...original,
        ...editForm,
        id: original.id,
        ticketId: original.ticketId || editForm.ticketId,
        ticketNumber: original.ticketNumber,
        createdAt: original.createdAt,
        createdDate: original.createdDate || editForm.createdDate,
        createdBy: original.createdBy || editForm.createdBy,
        createdByEmail: original.createdByEmail || editForm.createdByEmail,
        lastModifiedAt: new Date().toISOString(),
      };

      if (Object.prototype.hasOwnProperty.call(original, "subject")) {
        updatedTicket.subject = editForm.title;
      }

      storedTickets[index] = updatedTicket;

      localStorage.setItem(
        STORAGE_KEYS.tickets,
        JSON.stringify(storedTickets)
      );

      setTickets(storedTickets);
      setEditingTicket(null);
      setEditForm(null);
      setMessageType("success");
      setMessage(`Ticket ${getTicketId(updatedTicket)} updated successfully.`);
    } catch (error) {
      console.error("Unable to update ticket:", error);
      setMessageType("error");
      setMessage("Unable to update the ticket. Please try again.");
    }
  };

  const cancelEdit = () => {
    setEditingTicket(null);
    setEditForm(null);
    setMessage("");
  };

  const handleDelete = (ticket) => {
    const ticketId = getTicketId(ticket);

    if (!window.confirm(`Are you sure you want to delete ticket ${ticketId}?`)) {
      return;
    }

    const updatedTickets = tickets.filter(
      (item) =>
        item !== ticket &&
        getTicketId(item) !== ticketId
    );

    try {
      localStorage.setItem(
        STORAGE_KEYS.tickets,
        JSON.stringify(updatedTickets)
      );

      setTickets(updatedTickets);

      if (
        selectedTicket &&
        getTicketId(selectedTicket) === ticketId
      ) {
        setSelectedTicket(null);
      }

      if (
        editingTicket &&
        getTicketId(editingTicket) === ticketId
      ) {
        setEditingTicket(null);
        setEditForm(null);
      }

      const newTotalPages = Math.max(
        1,
        Math.ceil(updatedTickets.length / PAGE_SIZE)
      );

      setCurrentPage((page) => Math.min(page, newTotalPages));
    } catch (error) {
      console.error("Unable to delete ticket:", error);
      window.alert("Unable to delete the ticket. Please try again.");
    }
  };

  const isBug =
    normalize(editForm?.type) === "bug";

  return (
    <main className="module-container list-tickets-page">
      <div className="module-page-header list-tickets-header">
        <div>
          <h1>List of Tickets</h1>
          <p>View, search, manage and track support tickets.</p>
        </div>

        <div className="list-tickets-total-card">
          <span>Total Tickets</span>
          <strong>{tickets.length}</strong>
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

      {editingTicket && editForm ? (
        <TicketEditForm
          editForm={editForm}
          options={options}
          subCategoryOptions={subCategoryOptions}
          assignedUserOptions={assignedUserOptions}
          tickets={tickets}
          getTicketId={getTicketId}
          handleEditChange={handleEditChange}
          handleWatchers={handleWatchers}
          handleFiles={handleFiles}
          saveEdit={saveEdit}
          cancelEdit={cancelEdit}
          isBug={isBug}
        />
      ) : (
        <>
          <TicketFilters
            filters={filters}
            updateFilter={updateFilter}
            resetFilters={resetFilters}
            priorityOptions={priorityOptions}
            statusOptions={statusOptions}
            assignedOptions={assignedOptions}
          />

          <TicketTable
            filteredTickets={filteredTickets}
            paginatedTickets={paginatedTickets}
            currentPage={currentPage}
            pageSize={PAGE_SIZE}
            getTicketId={getTicketId}
            getSubject={getSubject}
            getApprovalStatus={getApprovalStatus}
            getStatusClass={getStatusClass}
            getTicketStatus={getTicketStatus}
            getPriority={getPriority}
            getCreatedBy={getCreatedBy}
            getAssignedTo={getAssignedTo}
            formatDate={formatDate}
            getTicketDate={getTicketDate}
            handleView={setSelectedTicket}
            openEdit={openEdit}
            handleDelete={handleDelete}
          />

          <TicketPagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />

          <TicketDetailsModal
            selectedTicket={selectedTicket}
            setSelectedTicket={setSelectedTicket}
            getTicketId={getTicketId}
            getSubject={getSubject}
            getApprovalStatus={getApprovalStatus}
            getTicketStatus={getTicketStatus}
            getPriority={getPriority}
            getCreatedBy={getCreatedBy}
            getAssignedTo={getAssignedTo}
            getTicketDate={getTicketDate}
            formatDate={formatDate}
          />
        </>
      )}
    </main>
  );
}
