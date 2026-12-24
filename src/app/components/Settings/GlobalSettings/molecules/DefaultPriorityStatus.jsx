"use client";

export default function DefaultPriorityStatus({
  settings,
  priorities,
  statuses,
  editing,
  updateField,
  getPriorityName,
  getStatusName,
}) {
  return (
    <section className="module-card global-settings-section">
      <div className="module-card-header">
        <div>
          <h2>Default Priority/Status</h2>
          <p>Select the default values for newly created tickets.</p>
        </div>
      </div>

      <div className="module-form-grid">
        <div className="module-form-group">
          <label className="module-label">Default Priority</label>

          <select
            className="module-select"
            value={settings.defaultPriority}
            disabled={!editing}
            onChange={(e) =>
              updateField("defaultPriority", e.target.value)
            }
          >
            <option value="">-- Select Priority --</option>

            {priorities.map((priority, index) => {
              const name = getPriorityName(priority);

              return (
                <option key={priority.id || index} value={name}>
                  {name}
                </option>
              );
            })}
          </select>
        </div>

        <div className="module-form-group">
          <label className="module-label">Default Status</label>

          <select
            className="module-select"
            value={settings.defaultStatus}
            disabled={!editing}
            onChange={(e) =>
              updateField("defaultStatus", e.target.value)
            }
          >
            <option value="">-- Select Status --</option>

            {statuses.map((status, index) => {
              const name = getStatusName(status);

              return (
                <option key={status.id || index} value={name}>
                  {name}
                </option>
              );
            })}
          </select>
        </div>
      </div>
    </section>
  );
}