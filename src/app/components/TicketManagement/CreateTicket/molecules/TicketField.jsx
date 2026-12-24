
"use client";

export default function TicketField({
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
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
        >
          <option value="">
            {placeholder || `-- Select ${label} --`}
          </option>

          {options.map((option, index) => (
            <option
              key={`${option.value}-${index}`}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          className="module-textarea"
          value={value}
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
          value={value}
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
