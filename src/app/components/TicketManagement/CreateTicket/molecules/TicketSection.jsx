
"use client";

export default function TicketSection({ number, title, children }) {
  return (
    <section className="module-card create-ticket-section">
      <div className="module-card-header create-ticket-section-heading">
        <span className="create-ticket-section-number">{number}</span>
        <h2>{title}</h2>
      </div>

      <div className="module-form-grid">
        {children}
      </div>
    </section>
  );
}
