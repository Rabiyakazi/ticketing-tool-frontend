"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2, Save, X } from "lucide-react";

import CompanyInformation from "./molecules/CompanyInformation";
import TimeZoneSettings from "./molecules/TimeZoneSettings";
import DefaultSLA from "./molecules/DefaultSLA";
import DefaultAssignee from "./molecules/DefaultAssignee";
import BusinessHours from "./molecules/BusinessHours";
import AutoLogout from "./molecules/AutoLogout";
import DefaultPriorityStatus from "./molecules/DefaultPriorityStatus";

const STORAGE_KEY = "cyradesk_global_settings";

const createDefaultSettings = () => ({
  companyName: "",
  logo: "",
  supportEmail: "",
  contactNumber: "",
  timeZone: "Asia/Kolkata",
  dateFormat: "DD-MM-YYYY",
  timeFormat: "12-hour",
  slas: [],
  assignees: [
    { name: "", email: "" },
    { name: "", email: "" },
    { name: "", email: "" },
  ],
  weekdayStart: "09:00",
  weekdayEnd: "18:00",
  weekendHolidayEnabled: false,
  autoLogout: 30,
  defaultPriority: "",
  defaultStatus: "",
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeSettings(parsed) {
  const defaults = createDefaultSettings();

  return {
    ...defaults,
    ...parsed,
    assignees:
      Array.isArray(parsed.assignees) && parsed.assignees.length === 3
        ? parsed.assignees.map((assignee) => ({
            name: assignee?.name || "",
            email: assignee?.email || "",
          }))
        : defaults.assignees,
    slas: Array.isArray(parsed.slas) ? parsed.slas : [],
  };
}

export default function GlobalSettings() {
  const [settings, setSettings] = useState(createDefaultSettings);
  const [priorities, setPriorities] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [editing, setEditing] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [newSla, setNewSla] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        setSettings(normalizeSettings(parsed));
      }

      const savedPriorities = JSON.parse(
        localStorage.getItem("cyradesk_priorities") || "[]"
      );

      const savedStatuses = JSON.parse(
        localStorage.getItem("cyradesk_statuses") || "[]"
      );

      setPriorities(
        Array.isArray(savedPriorities) ? savedPriorities : []
      );

      setStatuses(
        Array.isArray(savedStatuses) ? savedStatuses : []
      );
    } catch {
      setSettings(createDefaultSettings());
      setPriorities([]);
      setStatuses([]);
    }

    setLoaded(true);
  }, []);

  function updateField(field, value) {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function updateAssignee(index, field, value) {
    setSettings((previous) => {
      const updated = [...previous.assignees];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...previous,
        assignees: updated,
      };
    });
  }

  function addSla() {
    const name = newSla.trim();

    if (!name) {
      alert("Please enter an SLA name.");
      return;
    }

    if (
      settings.slas.some(
        (sla) => sla.toLowerCase() === name.toLowerCase()
      )
    ) {
      alert("This SLA already exists.");
      return;
    }

    updateField("slas", [...settings.slas, name]);
    setNewSla("");
  }

  function removeSla(index) {
    updateField(
      "slas",
      settings.slas.filter((_, i) => i !== index)
    );
  }

  function handleLogoUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Please select an image smaller than 1 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateField("logo", reader.result);
    };

    reader.readAsDataURL(file);
  }

  function handleSave() {
    if (
      settings.supportEmail &&
      !emailPattern.test(settings.supportEmail)
    ) {
      alert("Please enter a valid support email.");
      return;
    }

    for (let i = 0; i < settings.assignees.length; i++) {
      const assignee = settings.assignees[i];

      if (
        assignee.email &&
        !emailPattern.test(assignee.email)
      ) {
        alert(`Please enter a valid email for Assignee ${i + 1}.`);
        return;
      }
    }

    if (
      Number(settings.autoLogout) < 1 ||
      !Number.isFinite(Number(settings.autoLogout))
    ) {
      alert("Auto logout must be at least 1 minute.");
      return;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(settings)
      );

      setEditing(false);
      alert("Global settings saved successfully.");
    } catch {
      alert("Unable to save settings. The logo may be too large.");
    }
  }

  function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete all Global Settings?"
    );

    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);

    setSettings(createDefaultSettings());
    setEditing(false);
    setNewSla("");
  }

  function handleCancel() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        setSettings(normalizeSettings(parsed));
      } else {
        setSettings(createDefaultSettings());
      }
    } catch {
      setSettings(createDefaultSettings());
    }

    setEditing(false);
    setNewSla("");
  }

  function getPriorityName(priority) {
    return priority.priorityName || priority.name || priority.title || "";
  }

  function getStatusName(status) {
    return status.statusName || status.name || status.title || "";
  }

  if (!loaded) {
    return (
      <div className="module-container">
        <p>Loading Global Settings...</p>
      </div>
    );
  }

  return (
    <div className="module-container global-settings-page">
      <div className="module-page-header">
        <div>
          <h1>Global Settings</h1>
          <p>
            Configure company information and application preferences.
          </p>
        </div>

        <div className="module-actions">
          {!editing ? (
            <button
              type="button"
              className="module-btn module-btn-secondary"
              onClick={() => setEditing(true)}
            >
              <Pencil size={15} /> Edit
            </button>
          ) : (
            <>
              <button
                type="button"
                className="module-btn module-btn-primary"
                onClick={handleSave}
              >
                <Save size={15} /> Save
              </button>

              <button
                type="button"
                className="module-btn module-btn-secondary"
                onClick={handleCancel}
              >
                <X size={15} /> Cancel
              </button>
            </>
          )}

          <button
            type="button"
            className="module-btn module-btn-danger"
            onClick={handleDelete}
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>

      <div className="global-settings-form">
        <CompanyInformation
          settings={settings}
          editing={editing}
          updateField={updateField}
          handleLogoUpload={handleLogoUpload}
        />

        <TimeZoneSettings
          settings={settings}
          editing={editing}
          updateField={updateField}
        />

        <DefaultSLA
          settings={settings}
          editing={editing}
          newSla={newSla}
          setNewSla={setNewSla}
          addSla={addSla}
          removeSla={removeSla}
        />

        <DefaultAssignee
          settings={settings}
          editing={editing}
          updateAssignee={updateAssignee}
        />

        <BusinessHours
          settings={settings}
          editing={editing}
          updateField={updateField}
        />

        <AutoLogout
          settings={settings}
          editing={editing}
          updateField={updateField}
        />

        <DefaultPriorityStatus
          settings={settings}
          priorities={priorities}
          statuses={statuses}
          editing={editing}
          updateField={updateField}
          getPriorityName={getPriorityName}
          getStatusName={getStatusName}
        />

        {editing && (
          <div className="global-settings-bottom-actions">
            <button
              type="button"
              className="module-btn module-btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              type="button"
              className="module-btn module-btn-primary"
              onClick={handleSave}
            >
              <Save size={15} /> Save Global Settings
            </button>
          </div>
        )}
      </div>
    </div>
  );
}