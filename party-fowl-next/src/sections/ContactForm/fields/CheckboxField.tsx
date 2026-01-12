type CheckboxFieldProps = {
  id: string;
  name: string;
  label: string;
  className?: string;
};

export default function CheckboxField({ id, name, label, className }: CheckboxFieldProps) {
  const containerClassName = ["pf-contact__optin", className].filter(Boolean).join(" ");

  return (
    <div className={containerClassName}>
      <input id={id} name={name} type="checkbox" />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
