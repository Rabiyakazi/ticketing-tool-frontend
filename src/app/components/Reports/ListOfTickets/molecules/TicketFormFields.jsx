
"use client";

export function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  options,
  required = false,
  rows = 3,
  disabled = false,
  readOnly = false,
}) {
  return (
    <div className="module-form-group">
      <label className="module-label" htmlFor={name}>
        {label}
        {required && <span className="module-required"> *</span>}
      </label>

      {options ? (
        <select
          id={name}
          name={name}
          className="module-select"
          value={value ?? ""}
          onChange={onChange}
          required={required}
          disabled={disabled}
        >
          <option value="">
            {placeholder || `-- Select ${label} --`}
          </option>
          {options.map((option, index) => {
            const item =
              typeof option === "string"
                ? { value: option, label: option }
                : option;

            return (
              <option key={`${item.value}-${index}`} value={item.value}>
                {item.label}
              </option>
            );
          })}
        </select>
      ) : type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          className="module-textarea"
          value={value ?? ""}
          onChange={onChange}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          rows={rows}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
        />
      ) : (
        <input
          id={name}
          name={name}
          className="module-input"
          type={type}
          value={value ?? ""}
          onChange={onChange}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
        />
      )}
    </div>
  );
}

export function Section({ number, title, children }) {
  return (
    <section className="module-card create-ticket-section">
      <div className="module-card-header create-ticket-section-heading">
        <span className="create-ticket-section-number">{number}</span>
        <h2>{title}</h2>
      </div>

      <div className="module-form-grid">{children}</div>
    </section>
  );
}
