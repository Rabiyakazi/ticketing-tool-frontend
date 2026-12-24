
"use client";

import { useState } from "react";
import { Download, CheckCircle2, Save } from "lucide-react";

const CONFIG_KEY = "cyradesk_manual_backup_config";
const REQUESTS_KEY = "cyradesk_manual_backup_requests";

export default function ManualBackup() {
  const [fileName, setFileName] = useState("");
  const [filePath, setFilePath] = useState("");
  const [backupOption, setBackupOption] = useState("now");
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");

  const handleSave = (event) => {
    event.preventDefault();

    const trimmedName = fileName.trim();

    if (!trimmedName) {
      alert("Please enter a backup file name.");
      return;
    }

    const safeFileName = trimmedName.replace(/\.json$/i, "");

    if (!safeFileName || /[<>:"/\\|?*]/.test(safeFileName)) {
      alert("Please enter a valid file name.");
      return;
    }

    const configuration = {
      fileName: safeFileName,
      filePath: filePath.trim(),
      backupOption,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(CONFIG_KEY, JSON.stringify(configuration));

    if (backupOption === "now") {
      const appData = {};

      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);

        if (key && key.startsWith("cyradesk_")) {
          appData[key] = localStorage.getItem(key);
        }
      }

      const backupData = {
        application: "CyraDesk",
        backupType: "Manual Backup",
        createdAt: new Date().toISOString(),
        fileName: `${safeFileName}.json`,
        data: appData,
      };

      const blob = new Blob(
        [JSON.stringify(backupData, null, 2)],
        { type: "application/json" }
      );

      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = downloadUrl;
      link.download = `${safeFileName}.json`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(downloadUrl);

      setMessage("Backup downloaded successfully.");
    } else {
      const existingRequests = JSON.parse(
        localStorage.getItem(REQUESTS_KEY) || "[]"
      );

      existingRequests.push({
        id: Date.now(),
        ...configuration,
        status: "Pending",
      });

      localStorage.setItem(
        REQUESTS_KEY,
        JSON.stringify(existingRequests)
      );

      setMessage("Backup request saved for later.");
    }

    setSaved(true);
  };

  return (
    <div className="module-container manual-backup-page">
      <div className="module-page-header">
        <div>
          <h1>Manual Backup</h1>
          <p>
            Create and manage a manual backup of your CyraDesk data.
          </p>
        </div>
      </div>

      <form
        className="module-card manual-backup-card"
        onSubmit={handleSave}
      >
        <div className="module-card-header">
          <div>
            <h2>Manual Backup Settings</h2>
            <p>
              Enter the backup details and select your backup option.
            </p>
          </div>
        </div>

        <div className="module-form-group manual-backup-field">
          <label className="module-label" htmlFor="backup-file-name">
            File Name
          </label>

          <input
            id="backup-file-name"
            className="module-input"
            type="text"
            placeholder="Enter backup file name"
            value={fileName}
            onChange={(event) => {
              setFileName(event.target.value);
              setSaved(false);
              setMessage("");
            }}
            maxLength={100}
          />
        </div>

        <div className="module-form-group manual-backup-field">
          <label className="module-label" htmlFor="backup-file-path">
            File Path
          </label>

          <input
            id="backup-file-path"
            className="module-input"
            type="text"
            placeholder="Enter file path or storage location"
            value={filePath}
            onChange={(event) => {
              setFilePath(event.target.value);
              setSaved(false);
              setMessage("");
            }}
          />

          <span className="manual-backup-hint">
            Enter a reference location for your backup.
          </span>
        </div>

        <div className="module-form-group manual-backup-field">
          <label className="module-label">Backup Option</label>

          <div className="manual-backup-option-group">
            <label className="manual-backup-option">
              <input
                type="radio"
                name="backupOption"
                value="now"
                checked={backupOption === "now"}
                onChange={() => {
                  setBackupOption("now");
                  setSaved(false);
                  setMessage("");
                }}
              />
              <span>Download Now</span>
            </label>

            <label className="manual-backup-option">
              <input
                type="radio"
                name="backupOption"
                value="later"
                checked={backupOption === "later"}
                onChange={() => {
                  setBackupOption("later");
                  setSaved(false);
                  setMessage("");
                }}
              />
              <span>Download Later</span>
            </label>
          </div>
        </div>

        <div className="module-actions manual-backup-actions">
          <button
            type="submit"
            className="module-btn module-btn-primary"
          >
            {backupOption === "now" ? (
              <Download size={17} />
            ) : (
              <Save size={17} />
            )}
            Save
          </button>
        </div>

        {saved && (
          <div className="manual-backup-success">
            <CheckCircle2 size={17} />
            <span>{message}</span>
          </div>
        )}
      </form>
    </div>
  );
}
