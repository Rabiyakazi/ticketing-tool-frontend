"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "cyradesk_backup_logs";
const PAGE_SIZE = 10;

export default function BackupLogs() {
  const [logs, setLogs] = useState([]);
  const [date, setDate] = useState("");
  const [user, setUser] = useState("");
  const [status, setStatus] = useState("All");

  const [appliedFilters, setAppliedFilters] = useState({
    date: "",
    user: "",
    status: "All",
  });

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    try {
      const savedLogs = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      if (Array.isArray(savedLogs)) {
        setLogs(savedLogs);
      }
    } catch {
      setLogs([]);
    }
  }, []);

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      let logDate = "";

      if (log.dateTime) {
        const parsedDate = new Date(log.dateTime);

        if (!Number.isNaN(parsedDate.getTime())) {
          logDate = parsedDate.toISOString().slice(0, 10);
        }
      }

      const matchesDate =
        !appliedFilters.date || logDate === appliedFilters.date;

      const matchesUser =
        !appliedFilters.user ||
        String(log.triggeredBy || "")
          .toLowerCase()
          .includes(appliedFilters.user.toLowerCase());

      const matchesStatus =
        appliedFilters.status === "All" ||
        String(log.status || "").toLowerCase() ===
          appliedFilters.status.toLowerCase();

      return matchesDate && matchesUser && matchesStatus;
    });
  }, [logs, appliedFilters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLogs.length / PAGE_SIZE)
  );

  const visibleLogs = filteredLogs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleSearch = (event) => {
    event.preventDefault();

    setAppliedFilters({
      date,
      user: user.trim(),
      status,
    });

    setCurrentPage(1);
  };

  const formatDateTime = (value) => {
    if (!value) return "—";

    const parsedDate = new Date(value);

    if (Number.isNaN(parsedDate.getTime())) return value;

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleReset = () => {
    setDate("");
    setUser("");
    setStatus("All");

    setAppliedFilters({
      date: "",
      user: "",
      status: "All",
    });

    setCurrentPage(1);
  };

  return (
    <div className="module-container backup-logs-page">
      <div className="module-page-header">
        <h1>Backup Logs</h1>
        <p>
          View and search your backup activity records.
        </p>
      </div>

      <form
        className="module-card backup-logs-filter-card"
        onSubmit={handleSearch}
      >
        <div className="backup-logs-filter-grid">
          <div className="module-form-group">
            <label
              htmlFor="logDate"
              className="module-label"
            >
              Date
            </label>

            <input
              id="logDate"
              type="date"
              className="module-input"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>

          <div className="module-form-group">
            <label
              htmlFor="logUser"
              className="module-label"
            >
              User
            </label>

            <input
              id="logUser"
              type="text"
              className="module-input"
              placeholder="Enter user name"
              value={user}
              onChange={(event) => setUser(event.target.value)}
            />
          </div>

          <div className="module-form-group">
            <label
              htmlFor="logStatus"
              className="module-label"
            >
              Status
            </label>

            <select
              id="logStatus"
              className="module-select"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="All">All</option>
              <option value="Success">Success</option>
              <option value="Failed">Failed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="module-actions backup-logs-filter-actions">
          <button
            type="submit"
            className="module-btn module-btn-primary"
          >
            Search
          </button>

          <button
            type="button"
            className="module-btn module-btn-secondary"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </form>

      <div className="module-card backup-logs-table-card">
        <div className="backup-logs-table-header">
          <h2>Backup Activity</h2>
          <span>{filteredLogs.length} Records</span>
        </div>

        <div className="backup-logs-table-wrapper">
          <table className="backup-logs-table">
            <thead>
              <tr>
                <th>Sl No</th>
                <th>Date &amp; Time</th>
                <th>File Name</th>
                <th>File Path</th>
                <th>Action</th>
                <th>Triggered By</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {visibleLogs.length > 0 ? (
                visibleLogs.map((log, index) => {
                  const statusClass = String(log.status || "")
                    .toLowerCase()
                    .replace(/\s+/g, "");

                  return (
                    <tr key={log.id || `${log.dateTime}-${index}`}>
                      <td>
                        {(currentPage - 1) * PAGE_SIZE + index + 1}
                      </td>

                      <td>{formatDateTime(log.dateTime)}</td>

                      <td>{log.fileName || "—"}</td>

                      <td className="backup-logs-file-path">
                        {log.filePath || "—"}
                      </td>

                      <td>{log.action || "—"}</td>

                      <td>{log.triggeredBy || "—"}</td>

                      <td>
                        <span
                          className={`backup-logs-status-badge backup-logs-status-${statusClass || "unknown"}`}
                        >
                          {log.status || "Unknown"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="backup-logs-empty-state"
                  >
                    No backup logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="backup-logs-pagination">
          <span>
            Showing{" "}
            {filteredLogs.length === 0
              ? 0
              : (currentPage - 1) * PAGE_SIZE + 1}
            {" "}to{" "}
            {Math.min(
              currentPage * PAGE_SIZE,
              filteredLogs.length
            )}
            {" "}of {filteredLogs.length} records
          </span>

          <div className="backup-logs-pagination-buttons">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => page - 1)
              }
            >
              Previous
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((page) => page + 1)
              }
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}