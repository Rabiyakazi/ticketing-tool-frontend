"use client";

export default function BusinessHours({
  settings,
  editing,
  updateField,
}) {
  return (
    <section className="module-card global-settings-section">
      <div className="module-card-header">
        <div>
          <h2>Business Hours</h2>
          <p>Define your organization's working hours.</p>
        </div>
      </div>

      <div className="module-form-grid">
        <div className="module-form-group">
          <label className="module-label">Weekday Time - Start</label>
          <input
            className="module-input"
            type="time"
            value={settings.weekdayStart}
            disabled={!editing}
            onChange={(e) => updateField("weekdayStart", e.target.value)}
          />
        </div>

        <div className="module-form-group">
          <label className="module-label">Weekday Time - End</label>
          <input
            className="module-input"
            type="time"
            value={settings.weekdayEnd}
            disabled={!editing}
            onChange={(e) => updateField("weekdayEnd", e.target.value)}
          />
        </div>
      </div>

      <div className="global-settings-toggle-row">
        <div>
          <strong>Weekend/Holiday Toggle</strong>
          <p>
            {settings.weekendHolidayEnabled
              ? "Weekend and holiday working hours are enabled."
              : "Weekend and holiday working hours are disabled."}
          </p>
        </div>

        <button
          type="button"
          disabled={!editing}
          className={`global-settings-toggle ${
            settings.weekendHolidayEnabled ? "active" : ""
          }`}
          onClick={() =>
            updateField(
              "weekendHolidayEnabled",
              !settings.weekendHolidayEnabled
            )
          }
          aria-label="Toggle weekend and holiday working hours"
          aria-pressed={settings.weekendHolidayEnabled}
        >
          <span />
        </button>
      </div>
    </section>
  );
}