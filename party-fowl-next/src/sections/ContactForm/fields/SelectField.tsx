import type { SelectHTMLAttributes } from "react";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type SelectFieldProps = {
  id: string;
  name: string;
  label: string;
  options: SelectOption[];
  placeholder: string;
  required?: boolean;
  className?: string;
  selectProps?: SelectHTMLAttributes<HTMLSelectElement>;
};

const selectStyle = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 7.5l4.5 5 4.5-5' fill='none' stroke='%23ffffff' stroke-width='2.25' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 16px center",
  backgroundSize: "18px 18px",
};

export default function SelectField({
  id,
  name,
  label,
  options,
  placeholder,
  required = false,
  className,
  selectProps,
}: SelectFieldProps) {
  const wrapperClassName = ["pf-contact__field", className].filter(Boolean).join(" ");

  return (
    <div className={wrapperClassName}>
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        name={name}
        defaultValue=""
        required={required}
        className="pf-contact__select"
        style={selectStyle}
        {...selectProps}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
