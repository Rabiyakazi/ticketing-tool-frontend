
"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const STORAGE_KEY = "cyradesk_maintenance_settings";

const initialSettings = {
  enabled: false,
  message: "",
  startDate: "",
  endDate: "",
  startTime: "",
  endTime: "",
};

export default function MaintenanceMode() {
  const [settings, setSettings] = useState(initialSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        setSettings({
          ...initialSettings,
          ...JSON.parse(stored),
        });
      }
    } catch {
      setSettings(initialSettings);
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleModeChange = (enabled) => {
    setSettings((previous) => ({
      ...previous,
      enabled,
    }));

    setSaved(false);
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (
      settings.startDate &&
      settings.endDate &&
      settings.endDate < settings.startDate
    ) {
      alert("End date cannot be earlier than start date.");
      return;
    }

    if (
      settings.startDate === settings.endDate &&
      settings.startDate &&
      settings.startTime &&
      settings.endTime &&
      settings.endTime <= settings.startTime
    ) {
      alert("End time must be later than start time.");
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(settings)
    );

    setSaved(true);
  };

  return (
    <div className="module-container maintenance-mode-page">
      <div className="module-page-header">
        <h1>Maintenance Mode</h1>
        <p>
          Configure maintenance settings for your CyraDesk application.
        </p>
      </div>

      <form
        className="module-card maintenance-mode-card"
        onSubmit={handleSave}
      >
        <div className="module-card-header">
          <h2>Maintenance Settings</h2>
          <p>Manage application maintenance availability.</p>
        </div>

        <div className="module-form-group maintenance-mode-field">
          <label className="module-label">
            Maintenance Mode
          </label>

          <div className="maintenance-mode-radio-group">
            <label className="maintenance-mode-radio-option">
              <input
                type="radio"
                name="maintenanceMode"
                checked={settings.enabled === true}
                onChange={() => handleModeChange(true)}
              />
              <span>Enable</span>
            </label>

            <label className="maintenance-mode-radio-option">
              <input
                type="radio"
                name="maintenanceMode"
                checked={settings.enabled === false}
                onChange={() => handleModeChange(false)}
              />
              <span>Disable</span>
            </label>
          </div>
        </div>

        <div className="module-form-group maintenance-mode-field">
          <label
            className="module-label"
            htmlFor="maintenance-message"
          >
            Message
          </label>

          <textarea
            id="maintenance-message"
            className="module-textarea maintenance-mode-textarea"
            name="message"
            value={settings.message}
            onChange={handleChange}
            placeholder="Enter maintenance message"
            rows={4}
          />
        </div>

        <div className="maintenance-mode-divider" />

        <h3 className="maintenance-mode-section-title">
          Scheduled Date
        </h3>

        <div className="maintenance-mode-grid">
          <div className="module-form-group">
            <label
              className="module-label"
              htmlFor="start-date"
            >
              From
            </label>

            <input
              id="start-date"
              className="module-input"
              type="date"
              name="startDate"
              value={settings.startDate}
              onChange={handleChange}
            />
          </div>

          <div className="module-form-group">
            <label
              className="module-label"
              htmlFor="end-date"
            >
              To
            </label>

            <input
              id="end-date"
              className="module-input"
              type="date"
              name="endDate"
              value={settings.endDate}
              min={settings.startDate || undefined}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="maintenance-mode-divider" />

        <h3 className="maintenance-mode-section-title">
          Scheduled Time
        </h3>

        <div className="maintenance-mode-grid">
          <div className="module-form-group">
            <label
              className="module-label"
              htmlFor="start-time"
            >
              From
            </label>

            <input
              id="start-time"
              className="module-input"
              type="time"
              name="startTime"
              value={settings.startTime}
              onChange={handleChange}
            />
          </div>

          <div className="module-form-group">
            <label
              className="module-label"
              htmlFor="end-time"
            >
              To
            </label>

            <input
              id="end-time"
              className="module-input"
              type="time"
              name="endTime"
              value={settings.endTime}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="maintenance-mode-actions">
          <button
            type="submit"
            className="module-btn module-btn-primary"
          >
            Save
          </button>
        </div>

        {saved && (
          <div className="maintenance-mode-success">
            <CheckCircle2 size={17} />
            <span>
              Maintenance settings saved successfully.
            </span>
          </div>
        )}
      </form>
    </div>
  );
}
