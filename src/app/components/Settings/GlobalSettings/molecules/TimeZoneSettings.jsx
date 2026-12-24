"use client";

const timeZones = [
  "Asia/Kolkata",
  "Asia/Dubai",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Europe/London",
  "Europe/Paris",
  "America/New_York",
  "America/Los_Angeles",
  "Australia/Sydney",
  "UTC",
];

export default function TimeZoneSettings({
  settings,
  editing,
  updateField,
}) {
  return (
    <section className="module-card global-settings-section">
      <div className="module-card-header">
        <div>
          <h2>Time Zone & Date Format</h2>
          <p>Set the preferred time and date display formats.</p>
        </div>
      </div>

      <div className="module-form-grid">
        <div className="module-form-group">
          <label className="module-label">Time Zone</label>
          <select
            className="module-select"
            value={settings.timeZone}
            disabled={!editing}
            onChange={(e) => updateField("timeZone", e.target.value)}
          >
            {timeZones.map((zone) => (
              <option key={zone} value={zone}>
                {zone.replaceAll("_", " ")}
              </option>
            ))}
          </select>
        </div>

        <div className="module-form-group">
          <label className="module-label">Date Format</label>
          <select
            className="module-select"
            value={settings.dateFormat}
            disabled={!editing}
            onChange={(e) => updateField("dateFormat", e.target.value)}
          >
            <option value="DD-MM-YYYY">DD-MM-YYYY</option>
            <option value="MM-DD-YYYY">MM-DD-YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
          </select>
        </div>

        <div className="module-form-group">
          <label className="module-label">Time Format</label>
          <select
            className="module-select"
            value={settings.timeFormat}
            disabled={!editing}
            onChange={(e) => updateField("timeFormat", e.target.value)}
          >
            <option value="12-hour">12-hour (AM/PM)</option>
            <option value="24-hour">24-hour</option>
          </select>
        </div>
      </div>
    </section>
  );
}