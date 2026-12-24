
"use client";

import TicketField from "./TicketField";
import TicketSection from "./TicketSection";

export default function AssignmentWorkflowFields({
  form,
  handleChange,
  handleWatchers,
  options,
  assignedUserOptions,
}) {
  return (
    <TicketSection number="04" title="Assignment and Workflow">
      <TicketField
        label="Assign to Group"
        name="assignedGroup"
        value={form.assignedGroup}
        onChange={handleChange}
        options={options.groups}
      />

      <TicketField
        label="Assigned To"
        name="assignedTo"
        value={form.assignedTo}
        onChange={handleChange}
        options={assignedUserOptions}
      />

      <TicketField
        label="Assigned Email"
        name="assignedEmail"
        value={form.assignedEmail}
        onChange={() => {}}
        type="email"
        readOnly
      />

      <TicketField
        label="Assigned Date"
        name="assignedDate"
        value={form.assignedDate}
        onChange={handleChange}
        type="date"
      />

      <TicketField
        label="Required By Date"
        name="requiredByDate"
        value={form.requiredByDate}
        onChange={handleChange}
        type="date"
      />

      <TicketField
        label="Remarks"
        name="remarks"
        value={form.remarks}
        onChange={handleChange}
        type="textarea"
      />

      <div className="module-form-group">
        <label className="module-label" htmlFor="watchers">
          Watchers / CC
        </label>

        <select
          id="watchers"
          multiple
          value={form.watchers}
          onChange={handleWatchers}
          className="module-select create-ticket-watchers"
        >
          {options.users.map((user) => (
            <option
              key={user.item.id || user.value}
              value={user.value}
            >
              {user.label}
            </option>
          ))}
        </select>

        <small className="module-helper-text">
          Hold Ctrl (Windows) or Command (Mac) to select multiple users.
        </small>
      </div>
    </TicketSection>
  );
}
