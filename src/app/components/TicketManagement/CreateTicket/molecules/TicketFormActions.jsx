
"use client";

export default function TicketFormActions({
  handleReset,
}) {
  return (
    <div className="module-actions create-ticket-actions">
      <p className="module-helper-text">
        Fields marked with <span className="module-required">*</span>{" "}
        are required. New tickets start with Open status.
      </p>

      <div className="create-ticket-action-buttons">
        <button
          type="button"
          className="module-btn module-btn-secondary"
          onClick={handleReset}
        >
          Reset
        </button>

        <button
          type="submit"
          className="module-btn module-btn-primary"
        >
          Submit Ticket
        </button>
      </div>
    </div>
  );
}
