
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Menu,
  UserRound,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  CircleUserRound,
  X,
  Search,
} from "lucide-react";

import styles from "./ClientHeader.module.css";

export default function ClientHeader({
  onMenuClick,
  searchQuery,
  onSearchChange,
  searchResults = [],
  onSearchResultClick,
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const profileRef = useRef(null);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);

  const hasQuery = Boolean(searchQuery?.trim());

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }

      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setSearchOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSearchClear = () => {
    onSearchChange("");
    setSearchOpen(true);
    searchInputRef.current?.focus();
  };

  const handleResultClick = () => {
    setSearchOpen(false);
    onSearchChange("");
    onSearchResultClick?.();
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerGlow} />

      {/* LEFT SECTION */}
      <div className={styles.headerLeft}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
        >
          <Menu size={21} strokeWidth={2} />
        </button>
      </div>

      {/* HEADER MODULE SEARCH */}
      <div className={styles.searchContainer} ref={searchRef}>
        <div
          className={`${styles.searchBox} ${
            searchOpen ? styles.searchBoxFocused : ""
          }`}
        >
          <Search
            className={styles.searchIcon}
            size={18}
            strokeWidth={2}
          />

          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(event) => {
              onSearchChange(event.target.value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            placeholder="Search modules, pages..."
            aria-label="Search modules and pages"
            aria-expanded={searchOpen && hasQuery}
            autoComplete="off"
          />

          {hasQuery && (
            <button
              type="button"
              className={styles.searchClear}
              onClick={handleSearchClear}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}

          <span className={styles.searchShortcut}>SEARCH</span>
        </div>

        {searchOpen && hasQuery && (
          <div className={styles.searchDropdown}>
            <div className={styles.searchDropdownHeader}>
              <span>SEARCH RESULTS</span>
              <span>{searchResults.length} found</span>
            </div>

            {searchResults.length > 0 ? (
              <div className={styles.searchResults}>
                {searchResults.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleResultClick}
                    className={styles.searchResult}
                  >
                    <span className={styles.resultIcon}>
                      <Search size={14} />
                    </span>

                    <span className={styles.resultDetails}>
                      <strong>{item.title}</strong>
                      <small>{item.section || "CyraDesk"}</small>
                    </span>

                    <span className={styles.resultArrow}>↗</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className={styles.searchEmpty}>
                <Search size={20} />
                <strong>No matching modules found</strong>
                <span>Try another module or page name.</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* RIGHT SECTION */}
      <div className={styles.headerRight}>
        <div className={styles.profileWrapper} ref={profileRef}>
          <button
            type="button"
            className={`${styles.profileButton} ${
              profileOpen ? styles.profileButtonOpen : ""
            }`}
            onClick={() => setProfileOpen((previous) => !previous)}
            aria-expanded={profileOpen}
            aria-haspopup="true"
            aria-label="Open Super Admin profile menu"
          >
            <span className={styles.profileAvatar}>
              <UserRound size={22} strokeWidth={1.9} />
              <span className={styles.avatarShine} />
            </span>

            <span className={styles.profileDetails}>
              <span className={styles.profileName}>CyraSoft</span>
              <span className={styles.profileRole}>Super Admin</span>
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
                  <span>Super Admin</span>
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
                  <strong>Super Administrator</strong>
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
