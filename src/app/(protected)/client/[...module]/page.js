
"use client";

import { useParams } from "next/navigation";
import styles from "../client-dashboard.module.css";
import Dashboard from "../../../components/Dashboard/Dashboard";

const moduleTitles = {
  dashboard: "Dashboard",

  "create-user": "Create User",
  "view-user": "View User",

  "add-department": "Add Department",
  "add-branch": "Add Branch",
  "add-designation": "Add Designation",
  "add-role": "Add Role",
  "add-category": "Add Category",
  "add-priority": "Add Priority",
  "add-status": "Add Status",
  "add-module": "Add Module",
  "add-type": "Add Type",
  "add-group": "Add Group",
  "add-impact": "Add Impact",

  "create-ticket": "Create Ticket",

  "pending-approval-list": "Pending / Approval List",
  approvals: "Pending / Approval List",

  "list-of-tickets": "List Of Tickets",
  "list-of-department": "List Of Department",
  "list-of-branch": "List Of Branch",
  "list-of-designation": "List Of Designation",
  "list-of-role": "List Of Role",
  "list-of-category": "List Of Category",
  "list-of-priority": "List Of Priority",
  "list-of-status": "List Of Status",
  "list-of-module": "List Of Module",
  "list-of-type": "List Of Type",
  "list-of-group": "List Of Group",
  "list-of-impact": "List Of Impact",

  "global-settings": "Global Settings",
  "theme-customization": "Theme Customization",
  "backup-restore": "Backup & Restore",
  "manual-backup": "Manual Backup",
  "scheduled-backup": "Scheduled Backup",
  "restore-backup": "Restore Backup",
  "storage-settings": "Storage Settings",
  "retention-policy": "Retention Policy",
  "backup-logs": "Backup Logs",
  "language-localization": "Language & Localization",
  "maintenance-mode": "Maintenance Mode",
  "holiday-calendar": "Holiday Calendar",
};

export default function ClientModulePage() {
  const params = useParams();

  const modulePath = Array.isArray(params.module)
    ? params.module
    : [params.module];

  const currentModule = modulePath[modulePath.length - 1];

  if (currentModule === "dashboard") {
    return <Dashboard />;
  }

  const formattedName =
    moduleTitles[currentModule] ||
    (currentModule || "Client Module")
      .replaceAll("-", " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <div className={styles.modulePage}>
      <header className={styles.modulePageHeader}>
        <h1>{formattedName}</h1>
        <p>
          This module is part of your CyraDesk Client Portal.
          Its functionality will be added in the next development stage.
        </p>
      </header>

      <section className={styles.placeholderSection}>
        <div className={styles.placeholderIcon}>✦</div>

        <p className={styles.welcomeEyebrow}>
          CYRADESK CLIENT PORTAL
        </p>

        <span className={styles.comingSoon}>
          MODULE UNDER DEVELOPMENT
        </span>
      </section>
    </div>
  );
}
