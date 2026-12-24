"use client";

import { useRef, useState } from "react";

const STORAGE_KEY = "cyradesk_storage_settings";

export default function StorageSettings() {
  const fileInputRef = useRef(null);

  const [storageOption, setStorageOption] = useState("Cloud Storage");
  const [selectedPath, setSelectedPath] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handlePathChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setSelectedPath(file.name);
      setMessage("");
      setMessageType("");
    }
  };

  const handleSave = (event) => {
    event.preventDefault();

    const settings = {
      storageOption,
      selectedPath,
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setMessage("Storage settings saved successfully.");
      setMessageType("success");
    } catch {
      setMessage("Unable to save storage settings.");
      setMessageType("error");
    }
  };

  return (
    <div className="module-container storage-settings-page">
      <div className="module-page-header">
        <h1>Storage Settings</h1>
        <p>
          Configure where your backup storage will be maintained.
        </p>
      </div>

      <form
        className="module-card storage-settings-card"
        onSubmit={handleSave}
      >
        <div className="module-form-group storage-settings-field">
          <label
            htmlFor="storageOption"
            className="module-label"
          >
            Storage Option
          </label>

          <select
            id="storageOption"
            className="module-select"
            value={storageOption}
            onChange={(event) => {
              setStorageOption(event.target.value);
              setSelectedPath("");

              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }

              setMessage("");
              setMessageType("");
            }}
          >
            <option value="Cloud Storage">Cloud Storage</option>
            <option value="Local Server">Local Server</option>
          </select>
        </div>

        <div className="module-form-group storage-settings-field">
          <label
            htmlFor="storagePath"
            className="module-label"
          >
            Choose Path
          </label>

          <div className="storage-settings-file-picker">
            <input
              ref={fileInputRef}
              id="storagePath"
              type="file"
              onChange={handlePathChange}
            />
          </div>

          <span className="storage-settings-helper">
            {storageOption === "Cloud Storage"
              ? "Choose a reference file for your cloud storage configuration."
              : "Choose a file from your local system as a storage reference."}
          </span>
        </div>

        {selectedPath && (
          <div className="storage-settings-selected-path">
            Selected: {selectedPath}
          </div>
        )}

        {message && (
          <div
            className={`storage-settings-message ${
              messageType === "success"
                ? "storage-settings-success"
                : "storage-settings-error"
            }`}
          >
            {message}
          </div>
        )}

        <div className="module-actions storage-settings-actions">
          <button
            type="submit"
            className="module-btn module-btn-primary"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
