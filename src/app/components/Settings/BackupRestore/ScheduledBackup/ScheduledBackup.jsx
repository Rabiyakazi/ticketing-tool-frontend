"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const STORAGE_KEY = "cyradesk_scheduled_backup";

const initialSettings = {
  frequency: "Daily",
  date: "",
  time: "",
};

export default function ScheduledBackup() {
  const [settings, setSettings] = useState(initialSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);

        setSettings({
          ...initialSettings,
          ...parsed,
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

  const handleSave = (event) => {
    event.preventDefault();

    if (!settings.date || !settings.time) {
      alert("Please select the backup date and time.");
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...settings,
        updatedAt: new Date().toISOString(),
      })
    );

    setSaved(true);
  };

  return (
    <div className="module-container scheduled-backup-page">
      <div className="module-page-header">
        <h1>Scheduled Backup</h1>
        <p>
          Configure an automatic backup schedule for CyraDesk.
        </p>
      </div>

      <form
        className="module-card scheduled-backup-card"
        onSubmit={handleSave}
      >
        <div className="module-card-header">
          <h2>Scheduled Backup Settings</h2>
          <p>
            Select the backup frequency, date and time.
          </p>
        </div>

        <div className="module-form-group scheduled-backup-field">
          <label
            htmlFor="backup-frequency"
            className="module-label"
          >
            Frequency
          </label>

          <select
            id="backup-frequency"
            name="frequency"
            className="module-select"
            value={settings.frequency}
            onChange={handleChange}
          >
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
            <option value="Monthly">Monthly</option>
          </select>
        </div>

        <div className="scheduled-backup-divider" />

        <h3 className="scheduled-backup-section-title">
          Date and Time
        </h3>

        <div className="scheduled-backup-grid">
          <div className="module-form-group">
            <label
              htmlFor="backup-date"
              className="module-label"
            >
              Date
            </label>

            <input
              id="backup-date"
              type="date"
              name="date"
              className="module-input"
              value={settings.date}
              onChange={handleChange}
            />
          </div>

          <div className="module-form-group">
            <label
              htmlFor="backup-time"
              className="module-label"
            >
              Time
            </label>

            <input
              id="backup-time"
              type="time"
              name="time"
              className="module-input"
              value={settings.time}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="module-actions scheduled-backup-actions">
          <button
            type="submit"
            className="module-btn module-btn-primary"
          >
            Save
          </button>
        </div>

        {saved && (
          <div className="scheduled-backup-success">
            <CheckCircle2 size={17} />
            <span>
              Scheduled backup settings saved successfully.
            </span>
          </div>
        )}
      </form>
    </div>
  );
}