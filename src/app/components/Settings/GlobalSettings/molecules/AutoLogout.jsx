"use client";

export default function AutoLogout({
  settings,
  editing,
  updateField,
}) {
  return (
    <section className="module-card global-settings-section">
      <div className="module-card-header">
        <div>
          <h2>Auto Logout Timer</h2>
          <p>Set the preferred inactivity timeout.</p>
        </div>
      </div>

      <div className="module-form-grid">
        <div className="module-form-group">
          <label className="module-label">
            Logout After (minutes)
          </label>

          <input
            className="module-input"
            type="number"
            min="1"
            value={settings.autoLogout}
            disabled={!editing}
            placeholder="Enter minutes"
            onChange={(e) => updateField("autoLogout", e.target.value)}
          />
        </div>
      </div>
    </section>
  );
}