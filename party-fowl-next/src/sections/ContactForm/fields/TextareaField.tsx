import { forwardRef } from "react";

type TextareaFieldProps = {
  id: string;
  name: string;
  label: string;
  placeholder?: string;
  rows?: number;
  className?: string;
};

const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  ({ id, name, label, placeholder, rows = 3, className }, ref) => {
    const wrapperClassName = ["pf-contact__field", className].filter(Boolean).join(" ");

    return (
      <div className={wrapperClassName}>
        <label htmlFor={id}>{label}</label>
        <textarea id={id} name={name} placeholder={placeholder} rows={rows} ref={ref} className="pf-contact__textarea" />
      </div>
    );
  },
);

TextareaField.displayName = "TextareaField";

export default TextareaField;
