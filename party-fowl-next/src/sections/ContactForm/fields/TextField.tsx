import type { HTMLInputTypeAttribute, InputHTMLAttributes } from "react";

type TextFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
  required?: boolean;
  className?: string;
};

export default function TextField({
  id,
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
  required = false,
  className,
}: TextFieldProps) {
  const wrapperClassName = ["pf-contact__field", className].filter(Boolean).join(" ");

  return (
    <div className={wrapperClassName}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        required={required}
        className="pf-contact__input"
      />
    </div>
  );
}
