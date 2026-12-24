"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ThemeCustomization() {
  const [selectedTheme, setSelectedTheme] = useState("light");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("cyradesk_theme");

    if (["light", "dark", "system"].includes(savedTheme)) {
      setSelectedTheme(savedTheme);
    } else {
      localStorage.setItem("cyradesk_theme", "light");
      setSelectedTheme("light");
    }
  }, []);

  const handleThemeChange = (event) => {
    const theme = event.target.value;

    if (!["light", "dark", "system"].includes(theme)) {
      return;
    }

    setSelectedTheme(theme);
    localStorage.setItem("cyradesk_theme", theme);

    window.dispatchEvent(new Event("cyradesk-theme-change"));

    setSaved(true);
  };

  return (
    <div className="module-container theme-customization-page">
      <div className="module-page-header">
        <div>
          <h1>Theme Customization</h1>
          <p>
            Personalize the appearance of your CyraDesk dashboard.
          </p>
        </div>
      </div>

      <section className="module-card theme-customization-card">
        <div className="module-card-header">
          <div>
            <h2>Select Theme</h2>
            <p>Choose your preferred dashboard appearance.</p>
          </div>
        </div>

        <div className="module-form-group theme-customization-field">
          <label className="module-label" htmlFor="theme-select">
            Theme Preference
          </label>

          <select
            id="theme-select"
            className="module-select theme-customization-select"
            value={selectedTheme}
            onChange={handleThemeChange}
          >
            <option value="system">System Default</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>

          <span className="theme-customization-hint">
            Your selection is saved automatically and applies immediately.
          </span>
        </div>

        {saved && (
          <div className="theme-customization-success">
            <CheckCircle2 size={16} />
            <span>Theme preference updated successfully.</span>
          </div>
        )}
      </section>
    </div>
  );
}