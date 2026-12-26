"use client";

import TicketField from "./TicketField";
import TicketSection from "./TicketSection";

export default function RequesterInformationFields({
  form,
  handleChange,
  options,
}) {
  return (
    <TicketSection number="02" title="Requester Information">
      <div className="module-form-group">
        <label className="module-label" htmlFor="requestedFor">
          Requested For
          <span className="module-required"> *</span>
        </label>

        <input
          id="requestedFor"
          name="requestedFor"
          type="text"
          className="module-input"
          value={form.requestedFor}
          onChange={handleChange}
          list="ticket-requested-for-users"
          placeholder="Enter or select requester name"
          required
        />

        <datalist id="ticket-requested-for-users">
          {options.users.map((user, index) => (
            <option
              key={`${user.value}-${index}`}
              value={user.value}
            />
          ))}
        </datalist>
      </div>

      <TicketField
        label="Designation"
        name="designation"
        value={form.designation}
        onChange={() => {}}
        readOnly
      />

      <div className="module-form-group">
        <label className="module-label" htmlFor="requestedBy">
          Requested By
        </label>

        <input
          id="requestedBy"
          name="requestedBy"
          type="text"
          className="module-input"
          value={form.requestedBy}
          onChange={handleChange}
          list="ticket-requested-by-users"
          placeholder="Enter or select requester name"
        />

        <datalist id="ticket-requested-by-users">
          {options.users.map((user, index) => (
            <option
              key={`${user.value}-${index}`}
              value={user.value}
            />
          ))}
        </datalist>
      </div>

      <TicketField
        label="Email"
        name="email"
        value={form.email}
        onChange={handleChange}
        type="email"
      />

      <TicketField
        label="Contact No."
        name="contactNo"
        value={form.contactNo}
        onChange={handleChange}
      />

      <TicketField
        label="Department"
        name="department"
        value={form.department}
        onChange={handleChange}
        options={options.departments}
      />

      <TicketField
        label="Branch / Site"
        name="branch"
        value={form.branch}
        onChange={handleChange}
        options={options.branches}
      />

      <TicketField
        label="Floor / Room / Zone"
        name="floorRoomZone"
        value={form.floorRoomZone}
        onChange={handleChange}
      />
    </TicketSection>
  );
}