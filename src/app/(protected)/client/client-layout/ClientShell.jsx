
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import ClientSidebar from "./ClientSidebar";
import ClientHeader from "./ClientHeader";
import styles from "../client-dashboard.module.css";

export default function ClientShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const [authorized, setAuthorized] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [themePreference, setThemePreference] = useState("light");
  const [systemTheme, setSystemTheme] = useState("light");
  const [themeLoaded, setThemeLoaded] = useState(false);

  // Authentication
  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem(
      "cyradesk_client_authenticated"
    );

    if (isAuthenticated !== "true") {
      router.replace("/login");
      return;
    }

    setAuthorized(true);
  }, [router]);

  // Close mobile menu after navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Handle the header hamburger button
  const handleMenuClick = () => {
    if (window.matchMedia("(max-width: 900px)").matches) {
      setMobileMenuOpen((previous) => !previous);
    } else {
      setSidebarCollapsed((previous) => !previous);
    }
  };

  // Theme initialization
  useEffect(() => {
    const validThemes = ["light", "dark", "system"];

    // Reset existing users to Light only once.
    const migrationCompleted = localStorage.getItem(
      "cyradesk_light_theme_migration"
    );

    if (migrationCompleted !== "true") {
      localStorage.setItem("cyradesk_theme", "light");
      localStorage.setItem("cyradesk_light_theme_migration", "true");
    }

    const savedTheme = localStorage.getItem("cyradesk_theme");

    const initialTheme = validThemes.includes(savedTheme)
      ? savedTheme
      : "light";

    setThemePreference(initialTheme);

    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const updateSystemTheme = () => {
      setSystemTheme(mediaQuery.matches ? "dark" : "light");
    };

    const updatePreference = () => {
      const currentTheme = localStorage.getItem("cyradesk_theme");

      if (validThemes.includes(currentTheme)) {
        setThemePreference(currentTheme);
      } else {
        setThemePreference("light");
        localStorage.setItem("cyradesk_theme", "light");
      }
    };

    updateSystemTheme();
    setThemeLoaded(true);

    mediaQuery.addEventListener("change", updateSystemTheme);

    window.addEventListener(
      "cyradesk-theme-change",
      updatePreference
    );

    window.addEventListener("storage", updatePreference);

    return () => {
      mediaQuery.removeEventListener("change", updateSystemTheme);

      window.removeEventListener(
        "cyradesk-theme-change",
        updatePreference
      );

      window.removeEventListener("storage", updatePreference);
    };
  }, []);

  // Determine the actual theme
  const activeTheme =
    themePreference === "system"
      ? systemTheme
      : themePreference;

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("cyradesk_client_authenticated");
    router.replace("/login");
  };

  // Page title
  const lastSegment = pathname
    .split("/")
    .filter(Boolean)
    .pop();

  const pageTitle =
    pathname === "/client/dashboard"
      ? "Dashboard"
      : (lastSegment || "Client")
          .replaceAll("-", " ")
          .replace(/\b\w/g, (char) => char.toUpperCase());

  if (!authorized || !themeLoaded) {
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.loader}></div>
        <p>Verifying portal access...</p>
      </div>
    );
  }

  return (
    <div
      className={styles.clientLayout}
      data-theme={activeTheme}
      data-theme-preference={themePreference}
    >
      {mobileMenuOpen && (
        <button
          type="button"
          className={styles.mobileOverlay}
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <ClientSidebar
        onLogout={handleLogout}
        mobileMenuOpen={mobileMenuOpen}
        collapsed={sidebarCollapsed}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className={styles.mainArea}>
        <ClientHeader
          title={pageTitle}
          onMenuClick={handleMenuClick}
        />

        <main className={styles.pageContent}>
          {children}
        </main>
      </div>
    </div>
  );
}
