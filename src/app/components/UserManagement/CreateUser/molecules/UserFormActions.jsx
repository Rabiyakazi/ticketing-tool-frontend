
"use client";

export default function UserFormActions({ handleReset }) {
  return (
    <div className="module-actions">
      <button
        type="button"
        className="module-btn module-btn-secondary"
        onClick={handleReset}
      >
        Cancel
      </button>

      <button
        type="submit"
        className="module-btn module-btn-primary"
      >
        Save
      </button>
    </div>
  );
}
