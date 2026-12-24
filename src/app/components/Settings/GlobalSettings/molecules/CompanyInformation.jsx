"use client";

import { Upload } from "lucide-react";

export default function CompanyInformation({
  settings,
  editing,
  updateField,
  handleLogoUpload,
}) {
  return (
    <section className="module-card global-settings-section">
      <div className="module-card-header">
        <div>
          <h2>Company Information</h2>
          <p>Basic details of your organization.</p>
        </div>
      </div>

      <div className="module-form-grid">
        <div className="module-form-group">
          <label className="module-label">Company Name</label>
          <input
            className="module-input"
            type="text"
            value={settings.companyName}
            disabled={!editing}
            placeholder="Enter company name"
            onChange={(e) => updateField("companyName", e.target.value)}
          />
        </div>

        <div className="module-form-group">
          <label className="module-label">Logo Upload</label>

          <div className="global-settings-logo">
            {settings.logo && (
              <img src={settings.logo} alt="Company logo" />
            )}

            {editing && (
              <label className="global-settings-upload">
                <Upload size={15} />
                Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  hidden
                />
              </label>
            )}

            {!settings.logo && !editing && (
              <span className="global-settings-muted">
                No logo uploaded
              </span>
            )}
          </div>
        </div>

        <div className="module-form-group">
          <label className="module-label">Support Email</label>
          <input
            className="module-input"
            type="email"
            value={settings.supportEmail}
            disabled={!editing}
            placeholder="Enter support email"
            onChange={(e) => updateField("supportEmail", e.target.value)}
          />
        </div>

        <div className="module-form-group">
          <label className="module-label">Contact Number</label>
          <input
            className="module-input"
            type="tel"
            value={settings.contactNumber}
            disabled={!editing}
            placeholder="Enter contact number"
            onChange={(e) => updateField("contactNumber", e.target.value)}
          />
        </div>
      </div>
    </section>
  );
}