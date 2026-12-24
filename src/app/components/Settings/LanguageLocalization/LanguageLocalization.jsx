
"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const availableLanguages = [
  { value: "en", label: "English" },
  { value: "hi", label: "Hindi" },
  { value: "kn", label: "Kannada" },
];

export default function LanguageLocalization() {
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem("cyradesk_language");

    if (["en", "hi", "kn"].includes(savedLanguage)) {
      setSelectedLanguage(savedLanguage);
    } else {
      localStorage.setItem("cyradesk_language", "en");
      setSelectedLanguage("en");
    }
  }, []);

  const handleLanguageChange = (event) => {
    const language = event.target.value;

    if (!["en", "hi", "kn"].includes(language)) {
      return;
    }

    setSelectedLanguage(language);
    localStorage.setItem("cyradesk_language", language);

    document.documentElement.lang = language;

    window.dispatchEvent(
      new Event("cyradesk-language-change")
    );

    setSaved(true);
  };

  return (
    <div className="module-container language-localization-page">
      <div className="module-page-header">
        <h1>Language and Localization</h1>
        <p>
          Choose the language for your CyraDesk application.
        </p>
      </div>

      <section className="module-card language-localization-card">
        <div className="module-card-header">
          <h2>Language Settings</h2>
          <p>Manage your preferred application language.</p>
        </div>

        <div className="module-form-group language-localization-field">
          <label className="module-label">
            Default Language
          </label>

          <div className="language-localization-default">
            <span>English</span>
            <span className="language-localization-default-badge">
              Default
            </span>
          </div>
        </div>

        <div className="module-form-group language-localization-field">
          <label
            className="module-label"
            htmlFor="language-select"
          >
            Available Languages
          </label>

          <select
            id="language-select"
            className="module-select language-localization-select"
            value={selectedLanguage}
            onChange={handleLanguageChange}
          >
            {availableLanguages.map((language) => (
              <option
                key={language.value}
                value={language.value}
              >
                {language.label}
              </option>
            ))}
          </select>

          <span className="language-localization-hint">
            Your language preference is saved automatically.
          </span>
        </div>

        {saved && (
          <div className="language-localization-success">
            <CheckCircle2 size={16} />
            <span>
              Language preference updated successfully.
            </span>
          </div>
        )}
      </section>
    </div>
  );
}
