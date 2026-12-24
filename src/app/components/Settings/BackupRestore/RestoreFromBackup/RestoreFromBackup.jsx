"use client";

import { useRef, useState } from "react";

export default function RestoreFromBackup() {
  const fileInputRef = useRef(null);

  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    setMessage("");
    setMessageType("");

    if (!file) {
      setSelectedFile(null);
      setFileName("");
      return;
    }

    if (!file.name.toLowerCase().endsWith(".json")) {
      setSelectedFile(null);
      setFileName("");
      event.target.value = "";
      setMessage("Please select a valid JSON backup file.");
      setMessageType("error");
      return;
    }

    setSelectedFile(file);
    setFileName(file.name);
  };

  const getBackupData = (backup) => {
    const possibleData = [
      backup?.data,
      backup?.storage,
      backup?.backupData,
      backup?.localStorage,
      backup,
    ];

    for (const candidate of possibleData) {
      if (
        candidate &&
        typeof candidate === "object" &&
        !Array.isArray(candidate)
      ) {
        const entries = Object.entries(candidate).filter(([key]) =>
          key.startsWith("cyradesk_")
        );

        if (entries.length > 0) {
          return Object.fromEntries(entries);
        }
      }
    }

    return null;
  };

  const handleRestore = async (event) => {
    event.preventDefault();

    setMessage("");
    setMessageType("");

    if (!selectedFile) {
      setMessage("Please choose a backup file first.");
      setMessageType("error");
      return;
    }

    try {
      const fileContent = await selectedFile.text();
      const backup = JSON.parse(fileContent);
      const backupData = getBackupData(backup);

      if (!backupData) {
        setMessage(
          "No valid CyraDesk backup data was found in this file."
        );
        setMessageType("error");
        return;
      }

      const confirmed = window.confirm(
        "Restoring this backup will replace matching CyraDesk data currently stored in this browser. Do you want to continue?"
      );

      if (!confirmed) return;

      const previousValues = {};

      try {
        Object.keys(backupData).forEach((key) => {
          previousValues[key] = localStorage.getItem(key);
        });

        Object.entries(backupData).forEach(([key, value]) => {
          const storedValue =
            typeof value === "string"
              ? value
              : JSON.stringify(value);

          localStorage.setItem(key, storedValue);
        });
      } catch (error) {
        Object.entries(previousValues).forEach(([key, value]) => {
          if (value === null) {
            localStorage.removeItem(key);
          } else {
            localStorage.setItem(key, value);
          }
        });

        throw error;
      }

      setMessage(
        "Backup restored successfully. The page will now refresh."
      );
      setMessageType("success");

      window.alert("Backup restored successfully.");

      window.location.reload();
    } catch (error) {
      console.error("Restore error:", error);

      setMessage(
        "Unable to restore the backup. Please check the selected JSON file."
      );
      setMessageType("error");
    }
  };

  const handleReset = () => {
    setFileName("");
    setSelectedFile(null);
    setMessage("");
    setMessageType("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="module-container restore-backup-page">
      <div className="module-page-header">
        <h1>Restore from Backup</h1>
        <p>
          Restore your CyraDesk data using a previously downloaded backup.
        </p>
      </div>

      <form
        className="module-card restore-backup-card"
        onSubmit={handleRestore}
      >
        <div className="module-form-group restore-backup-field">
          <label
            htmlFor="fileName"
            className="module-label"
          >
            File Name
          </label>

          <input
            id="fileName"
            type="text"
            className="module-input"
            placeholder="Enter backup file name"
            value={fileName}
            readOnly
          />
        </div>

        <div className="module-form-group restore-backup-field">
          <label
            htmlFor="backupFile"
            className="module-label"
          >
            File Path
          </label>

          <div className="restore-backup-file-picker">
            <input
              ref={fileInputRef}
              id="backupFile"
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
            />
          </div>

          <span className="restore-backup-helper">
            Select the JSON backup file downloaded from CyraDesk.
          </span>
        </div>

        {message && (
          <div
            className={`restore-backup-message ${
              messageType === "success"
                ? "restore-backup-success"
                : "restore-backup-error"
            }`}
          >
            {message}
          </div>
        )}

        <div className="module-actions restore-backup-actions">
          <button
            type="submit"
            className="module-btn module-btn-primary"
            disabled={!selectedFile}
          >
            Restore
          </button>

          <button
            type="button"
            className="module-btn module-btn-secondary"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}