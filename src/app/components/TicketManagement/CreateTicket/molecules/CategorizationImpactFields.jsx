
"use client";

import TicketField from "./TicketField";
import TicketSection from "./TicketSection";

export default function CategorizationImpactFields({
  form,
  handleChange,
  options,
  subCategoryOptions,
}) {
  return (
    <TicketSection number="03" title="Categorization and Impact">
      <TicketField
        label="Category"
        name="category"
        value={form.category}
        onChange={handleChange}
        options={options.categories}
        required
      />

      <TicketField
        label="Sub Category"
        name="subCategory"
        value={form.subCategory}
        onChange={handleChange}
        options={subCategoryOptions}
        disabled={!form.category || subCategoryOptions.length === 0}
        placeholder={
          form.category
            ? "-- Select Sub Category --"
            : "-- Select Category First --"
        }
      />

      <TicketField
        label="Priority"
        name="priority"
        value={form.priority}
        onChange={handleChange}
        options={options.priorities}
        required
      />

      <TicketField
        label="Impact"
        name="impactLevel"
        value={form.impactLevel}
        onChange={handleChange}
        options={options.impacts}
      />

      <TicketField
        label="Asset ID / Serial No."
        name="assetId"
        value={form.assetId}
        onChange={handleChange}
      />

      <TicketField
        label="Service Affected"
        name="serviceAffected"
        value={form.serviceAffected}
        onChange={handleChange}
      />

      <TicketField
        label="Module"
        name="module"
        value={form.module}
        onChange={handleChange}
        options={options.modules}
      />
    </TicketSection>
  );
}
