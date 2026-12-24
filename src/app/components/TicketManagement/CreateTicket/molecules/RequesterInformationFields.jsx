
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
      <TicketField
        label="Requested For"
        name="requestedFor"
        value={form.requestedFor}
        onChange={handleChange}
        options={options.users}
        required
      />

      <TicketField
        label="Designation"
        name="designation"
        value={form.designation}
        onChange={() => {}}
        readOnly
      />

      <TicketField
        label="Requested By"
        name="requestedBy"
        value={form.requestedBy}
        onChange={handleChange}
        options={options.users}
      />

      <TicketField
        label="Email"
        name="email"
        value={form.email}
        onChange={() => {}}
        type="email"
        readOnly
      />

      <TicketField
        label="Contact No."
        name="contactNo"
        value={form.contactNo}
        onChange={() => {}}
        readOnly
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
