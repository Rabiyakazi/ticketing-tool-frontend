"use client";

export default function DefaultAssignee({
  settings,
  editing,
  updateAssignee,
}) {
  return (
    <section className="module-card global-settings-section">
      <div className="module-card-header">
        <div>
          <h2>Default Assignee</h2>
          <p>Configure up to three default assignees.</p>
        </div>
      </div>

      <div className="global-settings-assignee-list">
        {settings.assignees.map((assignee, index) => (
          <div className="global-settings-assignee-card" key={index}>
            <h3>Assignee {index + 1}</h3>

            <div className="module-form-grid">
              <div className="module-form-group">
                <label className="module-label">
                  Name {index + 1}
                </label>

                <input
                  className="module-input"
                  type="text"
                  value={assignee.name}
                  disabled={!editing}
                  placeholder="Enter name"
                  onChange={(e) =>
                    updateAssignee(index, "name", e.target.value)
                  }
                />
              </div>

              <div className="module-form-group">
                <label className="module-label">
                  Email {index + 1}
                </label>

                <input
                  className="module-input"
                  type="email"
                  value={assignee.email}
                  disabled={!editing}
                  placeholder="Enter email"
                  onChange={(e) =>
                    updateAssignee(index, "email", e.target.value)
                  }
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}