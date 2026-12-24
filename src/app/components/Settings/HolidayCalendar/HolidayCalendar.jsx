
"use client";

import { useEffect, useState } from "react";
import { Trash2, Plus, CheckCircle2 } from "lucide-react";

const STORAGE_KEY = "cyradesk_holidays_2026";

function formatDate(dateString) {
  if (!dateString) return "-";

  const [year, month, day] = dateString.split("-");
  return `${day}-${month}-${year}`;
}

function calculateDays(fromDate, toDate) {
  const start = new Date(`${fromDate}T00:00:00`);
  const end = new Date(`${toDate}T00:00:00`);

  return Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
}

export default function HolidayCalendar() {
  const [holidayName, setHolidayName] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [holidays, setHolidays] = useState([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);
        setHolidays(Array.isArray(parsed) ? parsed : []);
      }
    } catch {
      setHolidays([]);
    }
  }, []);

  const saveHolidays = (updatedHolidays) => {
    setHolidays(updatedHolidays);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedHolidays)
    );

    setSaved(true);
  };

  const handleAddHoliday = (event) => {
    event.preventDefault();

    const name = holidayName.trim();

    if (!name || !fromDate || !toDate) {
      alert("Please fill in all holiday details.");
      return;
    }

    if (
      !fromDate.startsWith("2026-") ||
      !toDate.startsWith("2026-")
    ) {
      alert("Please select dates within the year 2026.");
      return;
    }

    if (toDate < fromDate) {
      alert("To Date cannot be earlier than From Date.");
      return;
    }

    const newHoliday = {
      id: `${Date.now()}-${Math.random()}`,
      name,
      fromDate,
      toDate,
      days: calculateDays(fromDate, toDate),
    };

    const updatedHolidays = [...holidays, newHoliday].sort(
      (a, b) => a.fromDate.localeCompare(b.fromDate)
    );

    saveHolidays(updatedHolidays);

    setHolidayName("");
    setFromDate("");
    setToDate("");
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this holiday?"
    );

    if (!confirmed) return;

    const updatedHolidays = holidays.filter(
      (holiday) => holiday.id !== id
    );

    saveHolidays(updatedHolidays);
  };

  return (
    <div className="module-container holiday-calendar-page">
      <div className="module-page-header">
        <h1>Holiday Calendar - 2026</h1>
        <p>
          Add and manage holidays for the year 2026.
        </p>
      </div>

      <form
        className="module-card holiday-calendar-form-card"
        onSubmit={handleAddHoliday}
      >
        <div className="module-card-header">
          <h2>Add Holiday</h2>
          <p>Enter the holiday details below.</p>
        </div>

        <div className="holiday-calendar-form-grid">
          <div className="module-form-group">
            <label
              className="module-label"
              htmlFor="holiday-name"
            >
              Holiday Name
            </label>

            <input
              id="holiday-name"
              className="module-input"
              type="text"
              placeholder="e.g., Diwali"
              value={holidayName}
              onChange={(event) => {
                setHolidayName(event.target.value);
                setSaved(false);
              }}
              maxLength={100}
            />
          </div>

          <div className="module-form-group">
            <label
              className="module-label"
              htmlFor="from-date"
            >
              From Date
            </label>

            <input
              id="from-date"
              className="module-input"
              type="date"
              value={fromDate}
              min="2026-01-01"
              max="2026-12-31"
              onChange={(event) => {
                setFromDate(event.target.value);
                setSaved(false);
              }}
            />
          </div>

          <div className="module-form-group">
            <label
              className="module-label"
              htmlFor="to-date"
            >
              To Date
            </label>

            <input
              id="to-date"
              className="module-input"
              type="date"
              value={toDate}
              min={fromDate || "2026-01-01"}
              max="2026-12-31"
              onChange={(event) => {
                setToDate(event.target.value);
                setSaved(false);
              }}
            />
          </div>
        </div>

        <div className="holiday-calendar-form-actions">
          <button
            type="submit"
            className="module-btn module-btn-primary holiday-calendar-add-button"
          >
            <Plus size={17} />
            Add
          </button>
        </div>
      </form>

      <section className="module-card holiday-calendar-table-card">
        <div className="holiday-calendar-table-heading">
          <div>
            <h2>Holiday List - 2026</h2>
            <p>All holidays added for the year 2026.</p>
          </div>

          <span className="holiday-calendar-count">
            {holidays.length}{" "}
            {holidays.length === 1 ? "Holiday" : "Holidays"}
          </span>
        </div>

        <div className="holiday-calendar-table-wrapper">
          <table className="holiday-calendar-table">
            <thead>
              <tr>
                <th>Sl No</th>
                <th>Holiday</th>
                <th>From Date</th>
                <th>To Date</th>
                <th>No of Days</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {holidays.length === 0 ? (
                <tr>
                  <td colSpan="6" className="holiday-calendar-empty">
                    No holidays added for 2026.
                  </td>
                </tr>
              ) : (
                holidays.map((holiday, index) => (
                  <tr key={holiday.id}>
                    <td>{index + 1}</td>

                    <td className="holiday-calendar-name">
                      {holiday.name}
                    </td>

                    <td>{formatDate(holiday.fromDate)}</td>
                    <td>{formatDate(holiday.toDate)}</td>
                    <td>{holiday.days}</td>

                    <td>
                      <button
                        type="button"
                        className="holiday-calendar-delete-button"
                        onClick={() => handleDelete(holiday.id)}
                        title="Delete holiday"
                        aria-label={`Delete ${holiday.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {saved && (
          <div className="holiday-calendar-success">
            <CheckCircle2 size={16} />
            <span>
              Holiday information updated successfully.
            </span>
          </div>
        )}
      </section>
    </div>
  );
}
