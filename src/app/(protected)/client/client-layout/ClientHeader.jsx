
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu,
  UserRound,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  CircleUserRound,
  X,
} from "lucide-react";

import styles from "./ClientHeader.module.css";

export default function ClientHeader({ title, onMenuClick }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.headerGlow} />

      {/* LEFT SECTION */}
      <div className={styles.headerLeft}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={21} strokeWidth={2} />
        </button>

        <div className={styles.headingContent}>
          <div className={styles.breadcrumb}>
            <span className={styles.breadcrumbBrand}>CyraDesk</span>
            <span className={styles.breadcrumbDivider}>/</span>
            <span className={styles.breadcrumbWorkspace}>Workspace</span>
          </div>

          <h1 className={styles.pageTitle}>{title}</h1>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className={styles.headerRight}>
        <div className={styles.headerAccent}>
          <span className={styles.accentDot} />
          <span>IT Support Portal</span>
        </div>

        <div className={styles.profileWrapper} ref={profileRef}>
          <button
            type="button"
            className={`${styles.profileButton} ${
              profileOpen ? styles.profileButtonOpen : ""
            }`}
            onClick={() => setProfileOpen((previous) => !previous)}
            aria-expanded={profileOpen}
            aria-haspopup="true"
            aria-label="Open CyraSoft profile menu"
          >
            <span className={styles.profileAvatar}>
              <UserRound size={22} strokeWidth={1.9} />
              <span className={styles.avatarShine} />
            </span>

            <span className={styles.profileDetails}>
              <span className={styles.profileName}>CyraSoft</span>
              <span className={styles.profileRole}>
                Support Administrator
              </span>
            </span>

            <span className={styles.profileChevron}>
              <ChevronDown size={17} />
            </span>
          </button>

          {profileOpen && (
            <div className={styles.profileDropdown}>
              <div className={styles.dropdownGlow} />

              <div className={styles.dropdownTop}>
                <div className={styles.dropdownAvatar}>
                  <CircleUserRound size={28} strokeWidth={1.7} />
                </div>

                <div className={styles.dropdownIdentity}>
                  <strong>CyraSoft</strong>
                  <span>Support Administrator</span>
                </div>

                <button
                  type="button"
                  className={styles.dropdownClose}
                  onClick={() => setProfileOpen(false)}
                  aria-label="Close profile menu"
                >
                  <X size={16} />
                </button>
              </div>

              <div className={styles.dropdownDivider} />

              <div className={styles.accountInfo}>
                <div className={styles.accountIcon}>
                  <ShieldCheck size={17} />
                </div>

                <div>
                  <span className={styles.accountLabel}>
                    Account access
                  </span>
                  <strong>Administrator</strong>
                </div>

                <span className={styles.accessIndicator} />
              </div>

              <div className={styles.dropdownFooter}>
                <Sparkles size={14} />
                <span>Powered by CyraSoft</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
