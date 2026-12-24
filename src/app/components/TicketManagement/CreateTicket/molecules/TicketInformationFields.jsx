
"use client";

import TicketField from "./TicketField";
import TicketSection from "./TicketSection";

export default function TicketInformationFields({
  form,
  handleChange,
  options,
  lists,
  isBug,
  handleFiles,
}) {
  return (
    <TicketSection number="01" title="Ticket Information">
      <TicketField
        label="Ticket ID"
        name="ticketId"
        value={form.ticketId}
        onChange={() => {}}
        readOnly
      />

      <TicketField
        label="Title"
        name="title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <TicketField
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        type="textarea"
        required
      />

      <TicketField
        label="Notes"
        name="notes"
        value={form.notes}
        onChange={handleChange}
        type="textarea"
      />

      <TicketField
        label="Created By"
        name="createdBy"
        value={form.createdBy}
        onChange={() => {}}
        readOnly
      />

      <TicketField
        label="Created By Email"
        name="createdByEmail"
        value={form.createdByEmail}
        onChange={() => {}}
        readOnly
      />

      <TicketField
        label="Created Date"
        name="createdDate"
        value={form.createdDate}
        onChange={() => {}}
        type="date"
        readOnly
      />

      <TicketField
        label="Source"
        name="source"
        value={form.source}
        onChange={handleChange}
        options={["Portal", "Email", "Phone", "Chat"].map((value) => ({
          value,
          label: value,
        }))}
      />

      <TicketField
        label="Type"
        name="type"
        value={form.type}
        onChange={handleChange}
        options={options.types}
      />

      <TicketField
        label="Related Ticket"
        name="relatedTicket"
        value={form.relatedTicket}
        onChange={handleChange}
        options={lists.tickets.map((ticket) => {
          const id =
            ticket.ticketNumber ||
            ticket.ticketId ||
            ticket.id;

          return {
            value: String(id),
            label: `${id} - ${ticket.title || "Untitled ticket"}`,
          };
        })}
        placeholder="-- Select Related Ticket --"
      />

      {isBug && (
        <>
          <TicketField
            label="Steps to Reproduce"
            name="stepsToReproduce"
            value={form.stepsToReproduce}
            onChange={handleChange}
            type="textarea"
          />

          <TicketField
            label="Expected Outcome"
            name="expectedOutcome"
            value={form.expectedOutcome}
            onChange={handleChange}
            type="textarea"
          />

          <TicketField
            label="Actual Outcome"
            name="actualOutcome"
            value={form.actualOutcome}
            onChange={handleChange}
            type="textarea"
          />
        </>
      )}

      <div className="module-form-group">
        <label className="module-label" htmlFor="attachments">
          Attachments
        </label>

        <input
          id="attachments"
          type="file"
          multiple
          onChange={handleFiles}
          className="module-input"
        />

        {form.attachments.length > 0 && (
          <span className="module-helper-text">
            {form.attachments.join(", ")}
          </span>
        )}
      </div>
    </TicketSection>
  );
}
