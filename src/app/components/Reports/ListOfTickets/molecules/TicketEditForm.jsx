
"use client";

import { Field, Section } from "./TicketFormFields";

export default function TicketEditForm({
  editForm,
  options,
  subCategoryOptions,
  assignedUserOptions,
  tickets,
  getTicketId,
  handleEditChange,
  handleWatchers,
  handleFiles,
  saveEdit,
  cancelEdit,
  isBug,
}) {
  if (!editForm) return null;

  const form = editForm;

  const relatedTicketOptions = tickets
    .filter((ticket) => getTicketId(ticket) !== form.ticketId)
    .map((ticket) => ({
      value: getTicketId(ticket),
      label: `${getTicketId(ticket)} - ${
        ticket.title || ticket.subject || "Untitled ticket"
      }`,
    }));

  return (
    <form
      onSubmit={saveEdit}
      className="module-form create-ticket-form"
    >
      <div className="module-page-header">
        <div>
          <h1>Edit Ticket</h1>
          <p>Update the ticket information and assignment details.</p>
        </div>
      </div>

      <Section number="01" title="Ticket Information">
        <Field label="Ticket ID" name="ticketId" value={form.ticketId} readOnly onChange={() => {}} />
        <Field label="Title" name="title" value={form.title} onChange={handleEditChange} required />
        <Field label="Description" name="description" value={form.description} onChange={handleEditChange} type="textarea" required />
        <Field label="Notes" name="notes" value={form.notes} onChange={handleEditChange} type="textarea" />
        <Field label="Created By" name="createdBy" value={form.createdBy} onChange={() => {}} readOnly />
        <Field label="Created By Email" name="createdByEmail" value={form.createdByEmail} onChange={() => {}} readOnly />
        <Field label="Created Date" name="createdDate" value={form.createdDate} onChange={() => {}} type="date" readOnly />

        <Field
          label="Source"
          name="source"
          value={form.source}
          onChange={handleEditChange}
          options={["Portal", "Email", "Phone", "Chat"]}
        />

        <Field label="Type" name="type" value={form.type} onChange={handleEditChange} options={options.types} />

        <Field
          label="Related Ticket"
          name="relatedTicket"
          value={form.relatedTicket}
          onChange={handleEditChange}
          options={relatedTicketOptions}
          placeholder="-- Select Related Ticket --"
        />

        {isBug && (
          <>
            <Field label="Steps to Reproduce" name="stepsToReproduce" value={form.stepsToReproduce} onChange={handleEditChange} type="textarea" />
            <Field label="Expected Outcome" name="expectedOutcome" value={form.expectedOutcome} onChange={handleEditChange} type="textarea" />
            <Field label="Actual Outcome" name="actualOutcome" value={form.actualOutcome} onChange={handleEditChange} type="textarea" />
          </>
        )}

        <div className="module-form-group">
          <label className="module-label" htmlFor="attachments">Attachments</label>
          <input
            id="attachments"
            type="file"
            multiple
            onChange={handleFiles}
            className="module-input"
          />
          {form.attachments?.length > 0 && (
            <span className="module-helper-text">
              {form.attachments.join(", ")}
            </span>
          )}
        </div>
      </Section>

      <Section number="02" title="Requester Information">
        <Field label="Requested For" name="requestedFor" value={form.requestedFor} onChange={handleEditChange} options={options.users} required />
        <Field label="Designation" name="designation" value={form.designation} onChange={() => {}} readOnly />
        <Field label="Requested By" name="requestedBy" value={form.requestedBy} onChange={handleEditChange} options={options.users} />
        <Field label="Email" name="email" value={form.email} onChange={() => {}} type="email" readOnly />
        <Field label="Contact No." name="contactNo" value={form.contactNo} onChange={() => {}} readOnly />
        <Field label="Department" name="department" value={form.department} onChange={handleEditChange} options={options.departments} />
        <Field label="Branch / Site" name="branch" value={form.branch} onChange={handleEditChange} options={options.branches} />
        <Field label="Floor / Room / Zone" name="floorRoomZone" value={form.floorRoomZone} onChange={handleEditChange} />
      </Section>

      <Section number="03" title="Categorization and Impact">
        <Field label="Category" name="category" value={form.category} onChange={handleEditChange} options={options.categories} required />
        <Field label="Sub Category" name="subCategory" value={form.subCategory} onChange={handleEditChange} options={subCategoryOptions} />
        <Field label="Priority" name="priority" value={form.priority} onChange={handleEditChange} options={options.priorities} required />
        <Field label="Impact" name="impactLevel" value={form.impactLevel} onChange={handleEditChange} options={options.impacts} />
        <Field label="Asset ID / Serial No." name="assetId" value={form.assetId} onChange={handleEditChange} />
        <Field label="Service Affected" name="serviceAffected" value={form.serviceAffected} onChange={handleEditChange} />
        <Field label="Module" name="module" value={form.module} onChange={handleEditChange} options={options.modules} />
      </Section>

      <Section number="04" title="Assignment and Workflow">
        <Field label="Assign to Group" name="assignedGroup" value={form.assignedGroup} onChange={handleEditChange} options={options.groups} />
        <Field label="Assigned To" name="assignedTo" value={form.assignedTo} onChange={handleEditChange} options={assignedUserOptions} />
        <Field label="Assigned Email" name="assignedEmail" value={form.assignedEmail} onChange={() => {}} readOnly />
        <Field label="Assigned Date" name="assignedDate" value={form.assignedDate} onChange={handleEditChange} type="date" />
        <Field label="Required By Date" name="requiredByDate" value={form.requiredByDate} onChange={handleEditChange} type="date" />
        <Field label="Status" name="status" value={form.status} onChange={handleEditChange} options={options.statuses} />
        <Field label="Remarks" name="remarks" value={form.remarks} onChange={handleEditChange} type="textarea" />

        <div className="module-form-group">
          <label className="module-label" htmlFor="watchers">Watchers / CC</label>
          <select
            id="watchers"
            className="module-select"
            multiple
            value={form.watchers || []}
            onChange={handleWatchers}
          >
            {options.users.map((user) => (
              <option key={user.value} value={user.value}>
                {user.label}
              </option>
            ))}
          </select>
          <span className="module-helper-text">
            Hold Ctrl (Windows) to select multiple watchers.
          </span>
        </div>
      </Section>

      <div className="module-actions create-ticket-actions">
        <span className="module-helper-text">
          Fields marked with * are required.
        </span>

        <div className="create-ticket-action-buttons">
          <button
            type="button"
            className="module-btn module-btn-secondary"
            onClick={cancelEdit}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="module-btn module-btn-primary"
          >
            Save Changes
          </button>
        </div>
      </div>
    </form>
  );
}
