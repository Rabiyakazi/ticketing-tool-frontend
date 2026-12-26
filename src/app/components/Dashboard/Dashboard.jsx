
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Ticket, Clock3, AlertTriangle, UserX, ClipboardCheck, Plus,
  ArrowUpRight, RefreshCw, Inbox, Users, Activity, CheckCircle2,
  Timer, Building2, GitBranch, BriefcaseBusiness, Layers3,
  Tag, ShieldCheck, UserRound, TrendingUp, ChartNoAxesCombined,
  Settings2, Zap, CircleCheckBig, FolderKanban, X, Search,
  CalendarDays, ChevronRight, Eye, Filter, BarChart3,
  CircleAlert, UserCheck, Check, ArrowDownRight
} from "lucide-react";
import Link from "next/link";
import styles from "./Dashboard.module.css";

const STORAGE_KEYS = {
  tickets: "cyradesk_tickets",
  users: "cyradesk_users",
  departments: "cyradesk_departments",
  branches: "cyradesk_branches",
  designations: "cyradesk_designations",
  roles: "cyradesk_roles",
  categories: "cyradesk_categories",
  priorities: "cyradesk_priorities",
  statuses: "cyradesk_statuses",
  modules: "cyradesk_modules",
  types: "cyradesk_types",
  groups: "cyradesk_groups",
  impacts: "cyradesk_impacts",
};

const ROUTES = {
  createTicket: "/client/ticket-management/create-ticket",
  tickets: "/client/reports-and-analysis/list-of-tickets",
  approvals: "/client/approvals/pending-approval-list",
  users: "/client/user-management/view-user",
  createUser: "/client/user-management/create-user",
  departments: "/client/reports-and-analysis/list-of-department",
  branches: "/client/reports-and-analysis/list-of-branch",
  designations: "/client/reports-and-analysis/list-of-designation",
  roles: "/client/reports-and-analysis/list-of-role",
  categories: "/client/reports-and-analysis/list-of-category",
  priorities: "/client/reports-and-analysis/list-of-priority",
  statuses: "/client/reports-and-analysis/list-of-status",
  modules: "/client/reports-and-analysis/list-of-module",
  types: "/client/reports-and-analysis/list-of-type",
  groups: "/client/reports-and-analysis/list-of-group",
  impacts: "/client/reports-and-analysis/list-of-impact",
};

const DATE_OPTIONS = [
  { label: "Last 7 days", value: "7" },
  { label: "Last 30 days", value: "30" },
  { label: "Last 90 days", value: "90" },
  { label: "All time", value: "all" },
];

const ACTIVE_STATUSES = [
  "open", "new", "in progress", "in-progress", "assigned",
  "work in progress", "on hold", "pending",
];

const RESOLVED_STATUSES = ["resolved", "closed", "completed"];

const MODULES = [
  { key: "users", label: "Users", icon: Users, route: ROUTES.users, color: "blue" },
  { key: "departments", label: "Departments", icon: Building2, route: ROUTES.departments, color: "violet" },
  { key: "branches", label: "Branches", icon: GitBranch, route: ROUTES.branches, color: "teal" },
  { key: "designations", label: "Designations", icon: BriefcaseBusiness, route: ROUTES.designations, color: "gold" },
  { key: "roles", label: "Roles", icon: ShieldCheck, route: ROUTES.roles, color: "blue" },
  { key: "categories", label: "Categories", icon: Layers3, route: ROUTES.categories, color: "violet" },
  { key: "priorities", label: "Priorities", icon: Zap, route: ROUTES.priorities, color: "orange" },
  { key: "statuses", label: "Statuses", icon: CircleCheckBig, route: ROUTES.statuses, color: "teal" },
  { key: "modules", label: "Modules", icon: FolderKanban, route: ROUTES.modules, color: "blue" },
  { key: "types", label: "Types", icon: Tag, route: ROUTES.types, color: "gold" },
  { key: "groups", label: "Groups", icon: UserRound, route: ROUTES.groups, color: "violet" },
  { key: "impacts", label: "Impacts", icon: Activity, route: ROUTES.impacts, color: "orange" },
];

function readStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];

    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed)) return parsed;

    if (parsed && typeof parsed === "object") {
      for (const property of ["tickets", "records", "items", "data", "users", "results"]) {
        if (Array.isArray(parsed[property])) return parsed[property];
      }
    }

    return [];
  } catch {
    return [];
  }
}

function getValue(item, keys) {
  for (const key of keys) {
    const value = item?.[key];
    if (
      value !== undefined &&
      value !== null &&
      String(value).trim() !== ""
    ) {
      return value;
    }
  }
  return "";
}

function normalize(value) {
  return String(value ?? "").trim().toLowerCase();
}

function getTicketId(ticket) {
  return getValue(ticket, ["ticketId", "ticketNumber", "id"]) || "—";
}

function getTicketTitle(ticket) {
  return getValue(ticket, ["title", "subject", "ticketTitle"]) || "Untitled request";
}

function getTicketStatus(ticket) {
  return String(
    getValue(ticket, ["status", "statusName", "ticketStatus"]) || "Unknown"
  ).trim();
}

function getPriority(ticket) {
  return String(
    getValue(ticket, ["priorityName", "priority"]) || "Not specified"
  ).trim();
}

function getDepartment(ticket) {
  return String(
    getValue(ticket, ["departmentName", "department"]) || "Unassigned"
  ).trim();
}

function getBranch(ticket) {
  return String(
    getValue(ticket, ["branchName", "branch"]) || "Unassigned"
  ).trim();
}

function getCategory(ticket) {
  return String(
    getValue(ticket, ["categoryName", "category"]) || "Not specified"
  ).trim();
}

function getAssignedTo(ticket) {
  return String(
    getValue(ticket, ["assignedToName", "assignedTo", "assignedUser"]) || "Unassigned"
  ).trim();
}

function getRequesterEmail(ticket) {
  return normalize(
    getValue(ticket, [
      "createdByEmail", "email", "requestedForEmail", "requesterEmail"
    ])
  );
}

function getAssigneeEmail(ticket) {
  return normalize(
    getValue(ticket, ["assignedEmail", "assignedToEmail", "assigneeEmail"])
  );
}

function getCreatedDate(ticket) {
  return getValue(ticket, [
    "createdDate", "ticketDate", "createdAt", "dateCreated"
  ]);
}

function getResolutionDate(ticket) {
  return getValue(ticket, [
    "resolvedAt", "resolvedDate", "closedAt", "closedDate",
    "completedAt", "completedDate"
  ]);
}

function getSlaDate(ticket) {
  return getValue(ticket, [
    "slaDue", "slaDueDate", "slaDueAt", "dueDate", "dueAt"
  ]);
}

function parseDate(value) {
  if (!value) return null;

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : new Date(value);
  }

  const text = String(value).trim();
  if (!text) return null;

  // YYYY-MM-DD
  const isoDate = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

  if (isoDate) {
    const [, year, month, day] = isoDate;
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    return Number.isNaN(date.getTime()) ? null : date;
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const indianDate = text.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);

  if (indianDate) {
    const [, day, month, year] = indianDate;
    const date = new Date(Number(year), Number(month) - 1, Number(day));

    if (
      date.getFullYear() !== Number(year) ||
      date.getMonth() !== Number(month) - 1 ||
      date.getDate() !== Number(day)
    ) {
      return null;
    }

    return date;
  }

  const parsed = new Date(text);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatDate(value) {
  const date = parseDate(value);
  if (!date) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function isResolved(ticket) {
  return RESOLVED_STATUSES.includes(normalize(getTicketStatus(ticket)));
}

function isOpen(ticket) {
  return ["open", "new"].includes(normalize(getTicketStatus(ticket)));
}

function isOnHold(ticket) {
  return normalize(getTicketStatus(ticket)) === "on hold";
}

function isActive(ticket) {
  return ACTIVE_STATUSES.includes(normalize(getTicketStatus(ticket)));
}

function isUnassigned(ticket) {
  const assigned = normalize(getAssignedTo(ticket));
  return !assigned || ["unassigned", "not assigned", "none"].includes(assigned);
}

function needsApproval(ticket) {
  const required = normalize(
    getValue(ticket, ["approvalRequired", "approvalRequiredStatus"])
  );
  const approver = getValue(ticket, ["approverName", "approver", "approvalBy"]);
  const status = getValue(ticket, ["approvalStatus", "approval_status"]);

  return (
    ["yes", "true", "required"].includes(required) ||
    Boolean(approver) ||
    Boolean(status)
  );
}

function isPendingApproval(ticket) {
  if (!needsApproval(ticket)) return false;

  const status = normalize(
    getValue(ticket, ["approvalStatus", "approval_status"])
  );

  return !status || ["pending", "awaiting approval"].includes(status);
}

function getRoleScope(role) {
  const value = normalize(role);

  if (
    value.includes("employee") ||
    value.includes("end user") ||
    value === "user"
  ) return "user";

  if (
    value.includes("support") ||
    value.includes("agent") ||
    value.includes("technician") ||
    value.includes("staff")
  ) return "agent";

  return "admin";
}

function getSlaState(ticket, now = new Date()) {
  const raw = getSlaDate(ticket);
  const dueDate = parseDate(raw);

  if (!dueDate || isResolved(ticket)) return "not-applicable";

  // Date-only SLA deadlines remain valid until the end of that day.
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(raw).trim()) ||
      /^\d{1,2}[-/]\d{1,2}[-/]\d{4}$/.test(String(raw).trim())) {
    dueDate.setHours(23, 59, 59, 999);
  }

  if (dueDate < now) return "overdue";

  const hours = (dueDate.getTime() - now.getTime()) / 3600000;
  return hours <= 24 ? "approaching" : "on-track";
}

function countBy(items, getName) {
  const counts = new Map();

  items.forEach((item) => {
    const name = getName(item) || "Not specified";
    counts.set(name, (counts.get(name) || 0) + 1);
  });

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

function getStatusClass(value) {
  return normalize(value).replace(/[^a-z0-9]/g, "");
}

function getTrend(tickets, range) {
  const today = new Date();
  today.setHours(23, 59, 59, 999);

  const start = new Date();
  start.setHours(0, 0, 0, 0);

  if (range === "all") {
    const dates = tickets
      .map((ticket) => parseDate(getCreatedDate(ticket)))
      .filter(Boolean)
      .sort((a, b) => a - b);

    if (dates.length) {
      start.setTime(dates[0].getTime());
      start.setDate(1);
    }
  } else {
    start.setDate(start.getDate() - Number(range) + 1);
  }

  const buckets = new Map();

  function add(date, field) {
    let key;
    let label;

    if (range === "all") {
      key = `${date.getFullYear()}-${date.getMonth()}`;
      label = date.toLocaleDateString("en-IN", {
        month: "short",
        year: "2-digit",
      });
    } else if (Number(range) > 7) {
      const week = new Date(date);
      week.setDate(week.getDate() - week.getDay());

      key = `${week.getFullYear()}-${week.getMonth()}-${week.getDate()}`;
      label = week.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      });
    } else {
      key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      label = date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      });
    }

    if (!buckets.has(key)) {
      buckets.set(key, {
        key,
        label,
        received: 0,
        completed: 0,
        sortDate: date.getTime(),
      });
    }

    buckets.get(key)[field] += 1;
  }

  tickets.forEach((ticket) => {
    const date = parseDate(getCreatedDate(ticket));
    if (date && date >= start && date <= today) {
      add(date, "received");
    }
  });

  tickets.forEach((ticket) => {
    if (!isResolved(ticket)) return;

    const date = parseDate(getResolutionDate(ticket));

    if (date && date >= start && date <= today) {
      add(date, "completed");
    }
  });

  return [...buckets.values()]
    .sort((a, b) => a.sortDate - b.sortDate)
    .slice(-12);
}

function matchesText(ticket, search) {
  if (!search) return true;

  const value = [
    getTicketId(ticket),
    getTicketTitle(ticket),
    getTicketStatus(ticket),
    getPriority(ticket),
    getDepartment(ticket),
    getAssignedTo(ticket),
    getCategory(ticket),
  ].join(" ").toLowerCase();

  return value.includes(search.toLowerCase());
}

export default function Dashboard() {
  const [data, setData] = useState({});
  const [loggedInUser, setLoggedInUser] = useState({
    email: "",
    name: "",
    role: "",
  });

  const [dateRange, setDateRange] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const [report, setReport] = useState(null);
  const [reportSearch, setReportSearch] = useState("");

  const loadDashboardData = useCallback(() => {
    const next = {};

    Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
      next[key] = readStorage(storageKey);
    });

    setData(next);

    setLoggedInUser({
      email: sessionStorage.getItem("cyradesk_client_user_email") || "",
      role: sessionStorage.getItem("cyradesk_client_user_role") || "",
      name: sessionStorage.getItem("cyradesk_client_user_name") || "",
    });

    setLastUpdated(new Date());
    setLoading(false);
  }, []);

  useEffect(() => {
    loadDashboardData();

    const refresh = () => loadDashboardData();

    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);

    const interval = window.setInterval(loadDashboardData, 15000);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
      window.clearInterval(interval);
    };
  }, [loadDashboardData]);

  const scope = getRoleScope(loggedInUser.role);
  const tickets = data.tickets || [];

  const visibleTickets = useMemo(() => {
    const email = normalize(loggedInUser.email);
    const name = normalize(loggedInUser.name);

    if (scope === "user") {
      return tickets.filter((ticket) =>
        (email && getRequesterEmail(ticket) === email) ||
        (name && normalize(
          getValue(ticket, ["createdBy", "requestedFor", "requesterName"])
        ) === name)
      );
    }

    if (scope === "agent") {
      return tickets.filter((ticket) =>
        (email && getAssigneeEmail(ticket) === email) ||
        (name && normalize(getAssignedTo(ticket)) === name)
      );
    }

    return tickets;
  }, [tickets, loggedInUser, scope]);

  const departmentOptions = useMemo(() => {
    const values = [
      ...visibleTickets.map(getDepartment),
      ...(data.departments || []).map((item) =>
        getValue(item, ["departmentName", "name"])
      ),
    ].filter((value) => value && value !== "Unassigned");

    return [...new Set(values)].sort();
  }, [visibleTickets, data.departments]);

  const branchOptions = useMemo(() => {
    const values = [
      ...visibleTickets.map(getBranch),
      ...(data.branches || []).map((item) =>
        getValue(item, ["branchName", "name"])
      ),
    ].filter((value) => value && value !== "Unassigned");

    return [...new Set(values)].sort();
  }, [visibleTickets, data.branches]);

  const filteredTickets = useMemo(() => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);

    const start = new Date();
    start.setHours(0, 0, 0, 0);

    if (dateRange !== "all") {
      start.setDate(start.getDate() - Number(dateRange) + 1);
    }

    return visibleTickets.filter((ticket) => {
      const date = parseDate(getCreatedDate(ticket));

      const matchesDate =
        dateRange === "all" || (date && date >= start && date <= today);

      const matchesDepartment =
        departmentFilter === "All" ||
        normalize(getDepartment(ticket)) === normalize(departmentFilter);

      const matchesBranch =
        branchFilter === "All" ||
        normalize(getBranch(ticket)) === normalize(branchFilter);

      return matchesDate && matchesDepartment && matchesBranch;
    });
  }, [visibleTickets, dateRange, departmentFilter, branchFilter]);

  const metrics = useMemo(() => {
    const active = filteredTickets.filter(isActive);
    const slaTickets = filteredTickets.filter(
      (ticket) => getSlaDate(ticket) && !isResolved(ticket)
    );

    const overdue = slaTickets.filter(
      (ticket) => getSlaState(ticket) === "overdue"
    ).length;

    return {
      total: filteredTickets.length,
      open: filteredTickets.filter(isOpen).length,
      active: active.length,
      unassigned: active.filter(isUnassigned).length,
      pendingApproval: filteredTickets.filter(isPendingApproval).length,
      resolved: filteredTickets.filter(isResolved).length,
      overdue,
      slaConfigured: slaTickets.length,
      slaCompliant: slaTickets.length - overdue,
    };
  }, [filteredTickets]);

  const resolutionRate = metrics.total
    ? Math.round((metrics.resolved / metrics.total) * 100)
    : 0;

  const slaRate = metrics.slaConfigured
    ? Math.round((metrics.slaCompliant / metrics.slaConfigured) * 100)
    : 0;

  const statusData = useMemo(
    () => countBy(filteredTickets, getTicketStatus),
    [filteredTickets]
  );

  const priorityData = useMemo(
    () => countBy(filteredTickets, getPriority).slice(0, 6),
    [filteredTickets]
  );

  const departmentData = useMemo(
    () => countBy(
      filteredTickets.filter((ticket) => getDepartment(ticket) !== "Unassigned"),
      getDepartment
    ).slice(0, 6),
    [filteredTickets]
  );

  const categoryData = useMemo(
    () => countBy(filteredTickets, getCategory).slice(0, 6),
    [filteredTickets]
  );

  const trendData = useMemo(
    () => getTrend(filteredTickets, dateRange),
    [filteredTickets, dateRange]
  );

  const workloadData = useMemo(() => {
    const grouped = new Map();

    filteredTickets.filter(isActive).forEach((ticket) => {
      const name = getAssignedTo(ticket);

      const current = grouped.get(name) || {
        name,
        open: 0,
        onHold: 0,
        overdue: 0,
        total: 0,
      };

      current.total += 1;

      if (isOpen(ticket)) current.open += 1;
      if (isOnHold(ticket)) current.onHold += 1;

      if (getSlaState(ticket) === "overdue") {
        current.overdue += 1;
      }

      grouped.set(name, current);
    });

    return [...grouped.values()]
      .sort((a, b) => b.total - a.total)
      .slice(0, 7);
  }, [filteredTickets]);

  const slaData = useMemo(() => {
    const records = filteredTickets.filter(
      (ticket) => getSlaDate(ticket) && !isResolved(ticket)
    );

    return {
      configured: records.length,
      overdue: records.filter(
        (ticket) => getSlaState(ticket) === "overdue"
      ).length,
      approaching: records.filter(
        (ticket) => getSlaState(ticket) === "approaching"
      ).length,
      onTrack: records.filter(
        (ticket) => getSlaState(ticket) === "on-track"
      ).length,
    };
  }, [filteredTickets]);

  const recentTickets = useMemo(() => {
    return [...filteredTickets]
      .sort((a, b) =>
        (parseDate(getCreatedDate(b))?.getTime() || 0) -
        (parseDate(getCreatedDate(a))?.getTime() || 0)
      )
      .slice(0, 7);
  }, [filteredTickets]);

  const matchingTickets = useMemo(() => {
    return [...filteredTickets].sort((a, b) =>
      (parseDate(getCreatedDate(b))?.getTime() || 0) -
      (parseDate(getCreatedDate(a))?.getTime() || 0)
    );
  }, [filteredTickets]);

  const moduleCounts = useMemo(() => {
    const counts = {};

    MODULES.forEach((item) => {
      counts[item.key] = (data[item.key] || []).length;
    });

    return counts;
  }, [data]);

  const maxTrend = Math.max(
    1,
    ...trendData.map((item) => Math.max(item.received, item.completed))
  );

  const maxStatus = Math.max(1, ...statusData.map((item) => item.count));
  const maxPriority = Math.max(1, ...priorityData.map((item) => item.count));
  const maxDepartment = Math.max(1, ...departmentData.map((item) => item.count));
  const maxCategory = Math.max(1, ...categoryData.map((item) => item.count));

  const dashboardTitle =
    scope === "user"
      ? "My Dashboard"
      : scope === "agent"
        ? "Support Dashboard"
        : "Helpdesk Dashboard";

  const welcomeName = loggedInUser.name
    ? loggedInUser.name.split(" ")[0]
    : "there";

  function resetFilters() {
    setDateRange("all");
    setDepartmentFilter("All");
    setBranchFilter("All");
  }

  function openReport(title, list) {
    setReport({ title, tickets: list });
    setReportSearch("");
  }

  const displayedReportTickets = useMemo(() => {
    if (!report) return [];

    return report.tickets.filter((ticket) =>
      matchesText(ticket, reportSearch)
    );
  }, [report, reportSearch]);

  if (loading) {
    return (
      <main className={styles.dashboard}>
        <div className={styles.loadingState}>
          <span className={styles.loader} />
          Preparing your dashboard...
        </div>
      </main>
    );
  }

  return (
    <main className={styles.dashboard}>
      <section className={styles.hero}>
        <div className={styles.heroGlow} />

        <div className={styles.heroContent}>
          <div className={styles.heroEyebrow}>
            <span className={styles.heroDot} />
            CYRADESK SERVICE OPERATIONS
          </div>

          <h1>{dashboardTitle}</h1>

          <p>
            Good to see you, {welcomeName}. Here's your service desk
            performance at a glance.
          </p>

          <div className={styles.heroMeta}>
            <span><CalendarDays size={14} /> {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}</span>

            <span><Activity size={14} /> Live workspace data</span>
          </div>
        </div>

        <div className={styles.heroActions}>
          {lastUpdated && (
            <span className={styles.updatedText}>
              Updated {lastUpdated.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}

          <button
            type="button"
            className={styles.refreshButton}
            onClick={loadDashboardData}
            title="Refresh dashboard"
          >
            <RefreshCw size={16} />
          </button>

          {scope !== "user" && (
            <Link href={ROUTES.createTicket} className={styles.createButton}>
              <Plus size={17} /> Create Ticket
            </Link>
          )}
        </div>
      </section>

      <section className={styles.filterPanel}>
        <div className={styles.filterHeading}>
          <div>
            <h2><Settings2 size={16} /> Dashboard filters</h2>
            <p>Choose the period and workspace area for your reports.</p>
          </div>

          <button
            type="button"
            className={styles.resetButton}
            onClick={resetFilters}
          >
            <RefreshCw size={13} /> Reset
          </button>
        </div>

        <div className={styles.filterGrid}>
          <label className={styles.filterField}>
            <span>Date range</span>
            <select
              value={dateRange}
              onChange={(event) => setDateRange(event.target.value)}
            >
              {DATE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.filterField}>
            <span>Department</span>
            <select
              value={departmentFilter}
              onChange={(event) => setDepartmentFilter(event.target.value)}
            >
              <option value="All">All departments</option>
              {departmentOptions.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className={styles.filterField}>
            <span>Branch</span>
            <select
              value={branchFilter}
              onChange={(event) => setBranchFilter(event.target.value)}
            >
              <option value="All">All branches</option>
              {branchOptions.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className={`${styles.widget} ${styles.filterResults}`}>
        <div className={styles.widgetHeader}>
          <div>
            <h2>Filtered ticket results</h2>
            <p>All tickets matching the selected date range, department, and branch.</p>
          </div>
          <span className={styles.resultsCount}>
            {matchingTickets.length} {matchingTickets.length === 1 ? "ticket" : "tickets"}
          </span>
        </div>

        <div className={`${styles.tableWrap} ${styles.filterResultsTableWrap}`}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Subject</th>
                <th>Department</th>
                <th>Branch</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Created Date</th>
                <th>Report</th>
              </tr>
            </thead>
            <tbody>
              {matchingTickets.length ? (
                matchingTickets.map((ticket, index) => {
                  const status = getTicketStatus(ticket);

                  return (
                    <tr key={`${getTicketId(ticket)}-filtered-${index}`}>
                      <td className={styles.requestId}>{getTicketId(ticket)}</td>
                      <td className={styles.requestSubject}>{getTicketTitle(ticket)}</td>
                      <td>{getDepartment(ticket)}</td>
                      <td>{getBranch(ticket)}</td>
                      <td>{getPriority(ticket)}</td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles[getStatusClass(status)] || ""}`}>
                          {status}
                        </span>
                      </td>
                      <td>{formatDate(getCreatedDate(ticket))}</td>
                      <td>
                        <button
                          type="button"
                          className={styles.tableReportButton}
                          onClick={() => openReport(`Ticket ${getTicketId(ticket)}`, [ticket])}
                        >
                          <Eye size={14} /> View
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" className={styles.emptyTable}>
                    <Inbox size={25} />
                    <strong>No matching tickets found</strong>
                    <span>Try changing the date range, department, or branch filter.</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.sectionHeading}>
        <div>
          <span className={styles.sectionKicker}>PERFORMANCE OVERVIEW</span>
          <h2>Service desk at a glance</h2>
        </div>

        <span className={styles.liveLabel}>
          <i /> {metrics.total} matching tickets
        </span>
      </section>

      <section className={styles.metricGrid}>
        <button
          type="button"
          onClick={() => openReport("All tickets", filteredTickets)}
          className={`${styles.metricCard} ${styles.metricBlue}`}
        >
          <div className={styles.metricTop}>
            <span>Total requests</span>
            <span className={styles.metricIcon}><Ticket size={20} /></span>
          </div>
          <strong>{metrics.total}</strong>
          <small>All requests in selected period</small>
          <span className={styles.metricFoot}>Open detailed report <ArrowUpRight size={13} /></span>
        </button>

        <button
          type="button"
          onClick={() => openReport("Open requests", filteredTickets.filter(isOpen))}
          className={`${styles.metricCard} ${styles.metricAmber}`}
        >
          <div className={styles.metricTop}>
            <span>Open requests</span>
            <span className={styles.metricIcon}><Clock3 size={20} /></span>
          </div>
          <strong>{metrics.open}</strong>
          <small>Waiting for support action</small>
          <span className={styles.metricFoot}>View open requests <ArrowUpRight size={13} /></span>
        </button>

        <button
          type="button"
          onClick={() => openReport("Unassigned active tickets", filteredTickets.filter((ticket) => isActive(ticket) && isUnassigned(ticket)))}
          className={`${styles.metricCard} ${styles.metricViolet}`}
        >
          <div className={styles.metricTop}>
            <span>Unassigned active</span>
            <span className={styles.metricIcon}><UserX size={20} /></span>
          </div>
          <strong>{metrics.unassigned}</strong>
          <small>Active requests without an owner</small>
          <span className={styles.metricFoot}>Review assignments <ArrowUpRight size={13} /></span>
        </button>

        <button
          type="button"
          onClick={() => openReport("SLA overdue tickets", filteredTickets.filter((ticket) => getSlaState(ticket) === "overdue"))}
          className={`${styles.metricCard} ${styles.metricRose}`}
        >
          <div className={styles.metricTop}>
            <span>SLA overdue</span>
            <span className={styles.metricIcon}><AlertTriangle size={20} /></span>
          </div>
          <strong>{metrics.slaConfigured ? metrics.overdue : "—"}</strong>
          <small>{metrics.slaConfigured ? "Past their SLA deadline" : "No active SLA dates available"}</small>
          <span className={styles.metricFoot}>Monitor SLA <ArrowUpRight size={13} /></span>
        </button>

        <button
          type="button"
          onClick={() => openReport("Pending approvals", filteredTickets.filter(isPendingApproval))}
          className={`${styles.metricCard} ${styles.metricTeal}`}
        >
          <div className={styles.metricTop}>
            <span>Pending approvals</span>
            <span className={styles.metricIcon}><ClipboardCheck size={20} /></span>
          </div>
          <strong>{metrics.pendingApproval}</strong>
          <small>Awaiting approval decision</small>
          <span className={styles.metricFoot}>View pending approvals <ArrowUpRight size={13} /></span>
        </button>
      </section>

      <section className={styles.progressGrid}>
        <article className={styles.progressCard}>
          <div className={styles.progressCardTop}>
            <span className={styles.progressIcon}><TrendingUp size={18} /></span>
            Resolution progress
          </div>

          <div className={styles.progressNumber}>
            {resolutionRate}<small>%</small>
          </div>

          <div className={styles.progressTrack}>
            <div className={styles.progressFill} style={{ width: `${resolutionRate}%` }} />
          </div>

          <p>{metrics.resolved} resolved out of {metrics.total} filtered requests</p>
        </article>

        <article className={styles.progressCard}>
          <div className={styles.progressCardTop}>
            <span className={styles.progressIcon}><ShieldCheck size={18} /></span>
            SLA compliance
          </div>

          <div className={styles.progressNumber}>
            {metrics.slaConfigured ? `${slaRate}%` : "—"}
          </div>

          <div className={styles.progressTrack}>
            <div className={`${styles.progressFill} ${styles.slaFill}`} style={{ width: `${slaRate}%` }} />
          </div>

          <p>
            {metrics.slaConfigured
              ? `${metrics.slaCompliant} of ${metrics.slaConfigured} active SLA records are not overdue`
              : "Add SLA deadlines to tickets to track compliance"}
          </p>
        </article>

        <article className={styles.progressCard}>
          <div className={styles.progressCardTop}>
            <span className={styles.progressIcon}><Activity size={18} /></span>
            Active workload
          </div>

          <div className={styles.progressNumber}>{metrics.active}</div>

          <div className={styles.progressTrack}>
            <div
              className={`${styles.progressFill} ${styles.workloadFill}`}
              style={{ width: `${metrics.total ? (metrics.active / metrics.total) * 100 : 0}%` }}
            />
          </div>

          <p>{metrics.open} open · {metrics.unassigned} unassigned · {metrics.resolved} resolved</p>
        </article>
      </section>

      {scope === "admin" && (
        <>
          <section className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionKicker}>WORKSPACE</span>
              <h2>Module overview</h2>
            </div>
            <span className={styles.sectionHint}>Live counts from existing modules</span>
          </section>

          <section className={styles.moduleGrid}>
            {MODULES.map((item) => {
              const Icon = item.icon;

              return (
                <Link href={item.route} key={item.key} className={styles.moduleCard}>
                  <span className={`${styles.moduleIcon} ${styles[item.color]}`}>
                    <Icon size={19} />
                  </span>

                  <span className={styles.moduleInfo}>
                    <strong>{moduleCounts[item.key] || 0}</strong>
                    <small>{item.label}</small>
                  </span>

                  <ArrowUpRight className={styles.moduleArrow} size={15} />
                </Link>
              );
            })}
          </section>
        </>
      )}

      <section className={styles.sectionHeading}>
        <div>
          <span className={styles.sectionKicker}>ANALYTICS & REPORTING</span>
          <h2>Ticket performance</h2>
        </div>
        <span className={styles.sectionHint}>Click report items to explore their tickets</span>
      </section>

      <section className={styles.widgetGrid}>
        <article className={`${styles.widget} ${styles.trendWidget}`}>
          <div className={styles.widgetHeader}>
            <div>
              <h2>Request activity</h2>
              <p>Requests received compared with completed requests.</p>
            </div>
            <span className={styles.widgetIcon}><ChartNoAxesCombined size={19} /></span>
          </div>

          {trendData.length ? (
            <>
              <div className={styles.chartLegend}>
                <span><i className={styles.receivedLegend} /> Received</span>
                <span><i className={styles.completedLegend} /> Completed</span>
              </div>

              <div className={styles.trendChart}>
                {trendData.map((item) => (
                  <div className={styles.trendColumn} key={item.key}>
                    <div className={styles.barValues}>
                      <span>{item.received}</span>
                      <span>{item.completed}</span>
                    </div>

                    <div className={styles.barPair}>
                      <div className={styles.barTrack}>
                        <div
                          className={styles.receivedBar}
                          style={{ height: `${item.received / maxTrend * 100}%` }}
                        />
                      </div>

                      <div className={styles.barTrack}>
                        <div
                          className={styles.completedBar}
                          style={{ height: `${item.completed / maxTrend * 100}%` }}
                        />
                      </div>
                    </div>

                    <span className={styles.chartLabel}>{item.label}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <EmptyState text="Tickets with valid creation dates will appear here." />
          )}
        </article>

        <article className={styles.widget}>
          <div className={styles.widgetHeader}>
            <div>
              <h2>Request status</h2>
              <p>Distribution of requests by their current status.</p>
            </div>
            <span className={styles.widgetIcon}><CheckCircle2 size={19} /></span>
          </div>

          {statusData.length ? (
            <div className={styles.dataList}>
              {statusData.map((item) => (
                <button
                  type="button"
                  className={styles.clickableDataItem}
                  key={item.name}
                  onClick={() => openReport(`${item.name} tickets`, filteredTickets.filter((ticket) => normalize(getTicketStatus(ticket)) === normalize(item.name)))}
                >
                  <div className={styles.dataItem}>
                    <div className={styles.dataLine}>
                      <span>
                        <i className={`${styles.statusDot} ${styles[`dot_${getStatusClass(item.name)}`] || ""}`} />
                        {item.name}
                      </span>
                      <strong>{item.count}</strong>
                    </div>
                    <div className={styles.progressTrack}>
                      <div
                        className={`${styles.progressBar} ${styles[`bar_${getStatusClass(item.name)}`] || ""}`}
                        style={{ width: `${item.count / maxStatus * 100}%` }}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <EmptyState text="No requests match these filters." />
          )}
        </article>
      </section>

      <section className={styles.widgetGrid}>
        <article className={styles.widget}>
          <div className={styles.widgetHeader}>
            <div>
              <h2>Requests by priority</h2>
              <p>Understand the workload by priority.</p>
            </div>
            <span className={styles.widgetIcon}><Zap size={19} /></span>
          </div>

          {priorityData.length ? (
            <div className={styles.dataList}>
              {priorityData.map((item) => (
                <button
                  type="button"
                  className={styles.clickableDataItem}
                  key={item.name}
                  onClick={() => openReport(`${item.name} priority tickets`, filteredTickets.filter((ticket) => normalize(getPriority(ticket)) === normalize(item.name)))}
                >
                  <div className={styles.dataItem}>
                    <div className={styles.dataLine}>
                      <span>{item.name}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div className={styles.progressTrack}>
                      <div
                        className={`${styles.progressBar} ${styles[`priority_${normalize(item.name).replace(/[^a-z0-9]/g, "")}`] || ""}`}
                        style={{ width: `${item.count / maxPriority * 100}%` }}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <EmptyState text="No priority data is available." />
          )}
        </article>

        <article className={styles.widget}>
          <div className={styles.widgetHeader}>
            <div>
              <h2>Requests by department</h2>
              <p>Departments raising the most requests.</p>
            </div>
            <span className={styles.widgetIcon}><Building2 size={19} /></span>
          </div>

          {departmentData.length ? (
            <div className={styles.dataList}>
              {departmentData.map((item) => (
                <button
                  type="button"
                  className={styles.clickableDataItem}
                  key={item.name}
                  onClick={() => openReport(`${item.name} department tickets`, filteredTickets.filter((ticket) => normalize(getDepartment(ticket)) === normalize(item.name)))}
                >
                  <div className={styles.dataItem}>
                    <div className={styles.dataLine}>
                      <span>{item.name}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div className={styles.progressTrack}>
                      <div
                        className={`${styles.progressBar} ${styles.departmentBar}`}
                        style={{ width: `${item.count / maxDepartment * 100}%` }}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <EmptyState text="Department-wise ticket data will appear here." />
          )}
        </article>
      </section>

      <section className={styles.widgetGrid}>
        <article className={styles.widget}>
          <div className={styles.widgetHeader}>
            <div>
              <h2>Requests by category</h2>
              <p>Most common request categories.</p>
            </div>
            <span className={styles.widgetIcon}><Layers3 size={19} /></span>
          </div>

          {categoryData.length ? (
            <div className={styles.dataList}>
              {categoryData.map((item) => (
                <button
                  type="button"
                  className={styles.clickableDataItem}
                  key={item.name}
                  onClick={() => openReport(`${item.name} category tickets`, filteredTickets.filter((ticket) => normalize(getCategory(ticket)) === normalize(item.name)))}
                >
                  <div className={styles.dataItem}>
                    <div className={styles.dataLine}>
                      <span>{item.name}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div className={styles.progressTrack}>
                      <div
                        className={`${styles.progressBar} ${styles.categoryBar}`}
                        style={{ width: `${item.count / maxCategory * 100}%` }}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <EmptyState text="Category-wise ticket data will appear here." />
          )}
        </article>

        <article className={styles.widget}>
          <div className={styles.widgetHeader}>
            <div>
              <h2>SLA monitoring</h2>
              <p>Based on available SLA deadline fields.</p>
            </div>
            <span className={styles.widgetIcon}><Timer size={19} /></span>
          </div>

          {slaData.configured ? (
            <>
              <div className={styles.slaSummary}>
                <div>
                  <span className={styles.slaCaption}>Active requests with SLA dates</span>
                  <strong className={styles.slaTotal}>{slaData.configured}</strong>
                </div>

                <div
                  className={styles.slaCircle}
                  style={{ "--sla-value": `${slaRate}%` }}
                >
                  <strong>{slaRate}%</strong>
                  <small>Compliant</small>
                </div>
              </div>

              <div className={styles.slaRows}>
                <button
                  type="button"
                  onClick={() => openReport("Overdue SLA tickets", filteredTickets.filter((ticket) => getSlaState(ticket) === "overdue"))}
                >
                  <span><i className={styles.slaRed} /> Overdue</span>
                  <strong>{slaData.overdue}</strong>
                </button>

                <button
                  type="button"
                  onClick={() => openReport("SLA due within 24 hours", filteredTickets.filter((ticket) => getSlaState(ticket) === "approaching"))}
                >
                  <span><i className={styles.slaAmber} /> Due within 24 hours</span>
                  <strong>{slaData.approaching}</strong>
                </button>

                <button
                  type="button"
                  onClick={() => openReport("SLA on-track tickets", filteredTickets.filter((ticket) => getSlaState(ticket) === "on-track"))}
                >
                  <span><i className={styles.slaGreen} /> On track</span>
                  <strong>{slaData.onTrack}</strong>
                </button>
              </div>
            </>
          ) : (
            <EmptyState text="Add SLA deadlines to tickets to enable deadline monitoring." />
          )}
        </article>
      </section>

      <section className={styles.widget}>
        <div className={styles.widgetHeader}>
          <div>
            <h2>Technician workload</h2>
            <p>Active requests grouped by assigned support person.</p>
          </div>
          <span className={styles.widgetIcon}><Users size={19} /></span>
        </div>

        {workloadData.length ? (
          <div className={styles.tableWrap}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>Technician</th>
                  <th>Open</th>
                  <th>On hold</th>
                  <th>Overdue</th>
                  <th>Total active</th>
                  <th>Report</th>
                </tr>
              </thead>
              <tbody>
                {workloadData.map((item) => (
                  <tr key={item.name}>
                    <td className={styles.technicianName}>{item.name}</td>
                    <td>{item.open}</td>
                    <td>{item.onHold}</td>
                    <td>
                      <span className={item.overdue ? styles.overdueCount : ""}>
                        {item.overdue}
                      </span>
                    </td>
                    <td><strong>{item.total}</strong></td>
                    <td>
                      <button
                        type="button"
                        className={styles.tableReportButton}
                        onClick={() => openReport(`${item.name} workload`, filteredTickets.filter((ticket) => isActive(ticket) && normalize(getAssignedTo(ticket)) === normalize(item.name)))}
                      >
                        <Eye size={14} /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState text="Technician workload will appear when active requests are assigned." />
        )}
      </section>

      <section className={styles.widget}>
        <div className={styles.widgetHeader}>
          <div>
            <h2>Recent requests</h2>
            <p>Latest requests matching your selected filters.</p>
          </div>
          <button
            type="button"
            className={styles.viewAllLink}
            onClick={() => openReport("All filtered requests", filteredTickets)}
          >
            View all requests <ArrowUpRight size={15} />
          </button>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Subject</th>
                <th>Department</th>
                <th>Priority</th>
                <th>Technician</th>
                <th>Status</th>
                <th>Created</th>
                <th>Report</th>
              </tr>
            </thead>

            <tbody>
              {recentTickets.length ? (
                recentTickets.map((ticket, index) => {
                  const status = getTicketStatus(ticket);

                  return (
                    <tr key={`${getTicketId(ticket)}-${index}`}>
                      <td className={styles.requestId}>{getTicketId(ticket)}</td>
                      <td className={styles.requestSubject}>{getTicketTitle(ticket)}</td>
                      <td>{getDepartment(ticket)}</td>
                      <td>{getPriority(ticket)}</td>
                      <td>{getAssignedTo(ticket)}</td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles[getStatusClass(status)] || ""}`}>
                          {status}
                        </span>
                      </td>
                      <td>{formatDate(getCreatedDate(ticket))}</td>
                      <td>
                        <button
                          type="button"
                          className={styles.tableReportButton}
                          onClick={() => openReport(`Ticket ${getTicketId(ticket)}`, [ticket])}
                        >
                          <Eye size={14} /> View
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" className={styles.emptyTable}>
                    <Inbox size={25} />
                    <strong>No requests found</strong>
                    <span>There are no requests matching these filters.</span>
                    {scope !== "user" && (
                      <Link href={ROUTES.createTicket}>
                        <Plus size={14} /> Create a request
                      </Link>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.quickActions}>
        <div>
          <span className={styles.sectionKicker}>QUICK ACCESS</span>
          <h2>Keep work moving</h2>
          <p>Go directly to the areas you use most.</p>
        </div>

        <div className={styles.quickActionLinks}>
          {scope !== "user" && (
            <Link href={ROUTES.createTicket}><Plus size={16} /> Create ticket</Link>
          )}

          <button
            type="button"
            onClick={() => openReport("All filtered tickets", filteredTickets)}
          >
            <Ticket size={16} /> View ticket report
          </button>

          {scope === "admin" && (
            <Link href={ROUTES.createUser}><Users size={16} /> Add user</Link>
          )}

          <Link href={ROUTES.approvals}><ClipboardCheck size={16} /> Approvals</Link>
        </div>
      </section>

      {report && (
        <div
          className={styles.reportOverlay}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setReport(null);
          }}
        >
          <section className={styles.reportModal}>
            <div className={styles.reportHeader}>
              <div>
                <span className={styles.sectionKicker}>DETAILED REPORT</span>
                <h2>{report.title}</h2>
                <p>{displayedReportTickets.length} matching records</p>
              </div>

              <button
                type="button"
                className={styles.closeReport}
                onClick={() => setReport(null)}
                aria-label="Close report"
              >
                <X size={20} />
              </button>
            </div>

            <div className={styles.reportToolbar}>
              <label className={styles.reportSearch}>
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search ID, subject, status, priority..."
                  value={reportSearch}
                  onChange={(event) => setReportSearch(event.target.value)}
                />
              </label>

              <span className={styles.reportCount}>
                {displayedReportTickets.length} of {report.tickets.length} tickets
              </span>
            </div>

            <div className={styles.reportTableWrap}>
              <table className={styles.dataTable}>
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Subject</th>
                    <th>Department</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Technician</th>
                    <th>Status</th>
                    <th>Created</th>
                  </tr>
                </thead>

                <tbody>
                  {displayedReportTickets.length ? (
                    displayedReportTickets.map((ticket, index) => {
                      const status = getTicketStatus(ticket);

                      return (
                        <tr key={`${getTicketId(ticket)}-${index}`}>
                          <td className={styles.requestId}>{getTicketId(ticket)}</td>
                          <td className={styles.requestSubject}>{getTicketTitle(ticket)}</td>
                          <td>{getDepartment(ticket)}</td>
                          <td>{getCategory(ticket)}</td>
                          <td>{getPriority(ticket)}</td>
                          <td>{getAssignedTo(ticket)}</td>
                          <td>
                            <span className={`${styles.statusBadge} ${styles[getStatusClass(status)] || ""}`}>
                              {status}
                            </span>
                          </td>
                          <td>{formatDate(getCreatedDate(ticket))}</td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="8" className={styles.emptyTable}>
                        <Inbox size={24} />
                        <strong>No matching tickets</strong>
                        <span>Try another search term.</span>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className={styles.reportFooter}>
              <span>Report data is taken from your existing CyraDesk records.</span>
              <button type="button" onClick={() => setReport(null)}>
                Close report
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

function EmptyState({ text }) {
  return (
    <div className={styles.emptyState}>
      <Inbox size={25} />
      <strong>No data to display</strong>
      <span>{text}</span>
    </div>
  );
}
