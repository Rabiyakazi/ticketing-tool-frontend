"use client";

import { Plus, X } from "lucide-react";

export default function DefaultSLA({
  settings,
  editing,
  newSla,
  setNewSla,
  addSla,
  removeSla,
}) {
  return (
    <section className="module-card global-settings-section">
      <div className="module-card-header">
        <div>
          <h2>Default SLA</h2>
          <p>Add and manage the available SLA names.</p>
        </div>
      </div>

      <div className="global-settings-sla-row">
        <input
          className="module-input"
          type="text"
          value={newSla}
          disabled={!editing}
          placeholder="Enter SLA name"
          onChange={(e) => setNewSla(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && editing) {
              e.preventDefault();
              addSla();
            }
          }}
        />

        <button
          type="button"
          disabled={!editing}
          className="module-btn module-btn-primary"
          onClick={addSla}
        >
          <Plus size={15} /> Add SLA
        </button>
      </div>

      {settings.slas.length > 0 && (
        <div className="global-settings-sla-list">
          {settings.slas.map((sla, index) => (
            <div
              className="global-settings-sla-item"
              key={`${sla}-${index}`}
            >
              <span>{sla}</span>

              {editing && (
                <button
                  type="button"
                  onClick={() => removeSla(index)}
                  aria-label={`Remove ${sla}`}
                >
                  <X size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}