"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "cyradesk_retention_policy";

export default function RetentionPolicy() {
  const [days, setDays] = useState("");
  const [time, setTime] = useState("");
  const [period, setPeriod] = useState("AM");
  const [autoDeletion, setAutoDeletion] = useState("Off");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "null"
      );

      if (saved) {
        setDays(saved.days || "");
        setTime(saved.time || "");
        setPeriod(saved.period || "AM");
        setAutoDeletion(saved.autoDeletion || "Off");
      }
    } catch {
      console.error("Unable to load retention policy.");
    }
  }, []);

  const handleSave = (event) => {
    event.preventDefault();
    setMessage("");
    setMessageType("");

    if (!days || Number(days) < 1) {
      setMessage("Please enter a valid number of days.");
      setMessageType("error");
      return;
    }

    if (!time) {
      setMessage("Please select a time.");
      setMessageType("error");
      return;
    }

    const policy = {
      days: Number(days),
      time,
      period,
      autoDeletion,
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(policy));
      setMessage("Retention policy saved successfully.");
      setMessageType("success");
    } catch {
      setMessage("Unable to save retention policy.");
      setMessageType("error");
    }
  };

  return (
    <div className="module-container retention-policy-page">
      <div className="module-page-header">
        <h1>Retention Policy</h1>
        <p>
          Configure how long backup files should be retained.
        </p>
      </div>

      <form
        className="module-card retention-policy-card"
        onSubmit={handleSave}
      >
        <div className="module-form-group retention-policy-field">
          <label
            htmlFor="backupDays"
            className="module-label"
          >
            Backup Older Than
          </label>

          <div className="retention-policy-days">
            <input
              id="backupDays"
              type="number"
              min="1"
              placeholder="Enter days"
              className="module-input"
              value={days}
              onChange={(event) => setDays(event.target.value)}
            />

            <span>Days</span>
          </div>
        </div>

        <div className="module-form-group retention-policy-field">
          <label
            htmlFor="retentionTime"
            className="module-label"
          >
            Time
          </label>

          <div className="retention-policy-time">
            <input
              id="retentionTime"
              type="time"
              className="module-input"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              aria-label="Select time"
            />

            <select
              className="module-select"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              aria-label="AM or PM"
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
        </div>

        <div className="module-form-group retention-policy-field">
          <label className="module-label">
            Enable Auto Deletion
          </label>

          <div className="retention-policy-toggle">
            <button
              type="button"
              className={`retention-policy-toggle-option ${
                autoDeletion === "Off" ? "active" : ""
              }`}
              onClick={() => {
                setAutoDeletion("Off");
                setMessage("");
                setMessageType("");
              }}
            >
              Off
            </button>

            <button
              type="button"
              className={`retention-policy-toggle-option ${
                autoDeletion === "On" ? "active" : ""
              }`}
              onClick={() => {
                setAutoDeletion("On");
                setMessage("");
                setMessageType("");
              }}
            >
              On
            </button>
          </div>

          <span className="retention-policy-helper">
            When enabled, backups older than the configured number of
            days are eligible for deletion.
          </span>
        </div>

        {message && (
          <div
            className={`retention-policy-message ${
              messageType === "success"
                ? "retention-policy-success"
                : "retention-policy-error"
            }`}
          >
            {message}
          </div>
        )}

        <div className="module-actions retention-policy-actions">
          <button
            type="submit"
            className="module-btn module-btn-primary"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}