'use client';

import type { AnchorHTMLAttributes, FormEvent, InputHTMLAttributes } from "react";
import { useEffect, useRef, useState } from "react";

import Button from "@/components/ui/Button";
import CheckboxField from "./fields/CheckboxField";
import SelectField, { type SelectOption } from "./fields/SelectField";
import TextareaField from "./fields/TextareaField";
import TextField from "./fields/TextField";

type ContactFormProps = {
  privacyLink: string;
  termsLink: string;
};

type StatusKind = "success" | "error";

type StatusMessage = {
  text: string;
  kind: StatusKind;
};

type ContactFieldBase = {
  id: string;
  name: string;
  label: string;
  wrapperClassName?: string;
};

type TextFieldConfig = ContactFieldBase & {
  kind: "text";
  type: InputHTMLAttributes<HTMLInputElement>["type"];
  placeholder: string;
  autoComplete?: string;
  inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
  required?: boolean;
};

type SelectFieldConfig = ContactFieldBase & {
  kind: "select";
  placeholder: string;
  options: SelectOption[];
  required?: boolean;
};

type TextareaFieldConfig = ContactFieldBase & {
  kind: "textarea";
  placeholder?: string;
  rows?: number;
};

type ContactFieldConfig = TextFieldConfig | SelectFieldConfig | TextareaFieldConfig;

const SUBJECT_OPTIONS: SelectOption[] = [
  { value: "general", label: "General inquiry" },
  { value: "catering", label: "Catering" },
  { value: "events", label: "Events" },
  { value: "press", label: "Press" },
  { value: "feedback", label: "Feedback" },
];

const LOCATION_OPTIONS: SelectOption[] = [
  { value: "nashville", label: "Nashville" },
  { value: "murfreesboro", label: "Murfreesboro" },
];

const CONTACT_FIELD_CONFIG: ContactFieldConfig[] = [
  {
    kind: "text",
    id: "pf-contact-first-name",
    name: "firstName",
    label: "First Name *",
    type: "text",
    placeholder: "First name",
    autoComplete: "given-name",
    required: true,
    wrapperClassName: "pf-contact__field--full",
  },
  {
    kind: "text",
    id: "pf-contact-last-name",
    name: "lastName",
    label: "Last Name *",
    type: "text",
    placeholder: "Last name",
    autoComplete: "family-name",
    required: true,
  },
  {
    kind: "text",
    id: "pf-contact-phone",
    name: "phoneNumber",
    label: "Phone Number *",
    type: "tel",
    placeholder: "Best number",
    autoComplete: "tel",
    inputMode: "tel",
    required: true,
  },
  {
    kind: "text",
    id: "pf-contact-email",
    name: "emailAddress",
    label: "Email Address *",
    type: "email",
    placeholder: "Email we can reach",
    autoComplete: "email",
    required: true,
  },
  {
    kind: "select",
    id: "pf-contact-subject",
    name: "contactSubject",
    label: "Contact Subject *",
    placeholder: "Select your contact reason",
    options: SUBJECT_OPTIONS,
    required: true,
  },
  {
    kind: "select",
    id: "pf-contact-location",
    name: "location",
    label: "Preferred Location *",
    placeholder: "Select a location",
    options: LOCATION_OPTIONS,
    required: true,
    wrapperClassName: "pf-contact__field--full",
  },
  {
    kind: "textarea",
    id: "pf-contact-message",
    name: "message",
    label: "Message",
    placeholder: "Tell us what you're planning",
    rows: 3,
    wrapperClassName: "pf-contact__field--full",
  },
];

export const CONTACT_FORM_ID = "pf-contact-form";

const LINK_CLASS_NAME =
  "underline decoration-dotted decoration-white/40 text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7dc3b8]";

const isExternalLink = (href: string) => /^https?:\/\//i.test(href);

const getLinkProps = (href: string): AnchorHTMLAttributes<HTMLAnchorElement> => {
  const props: AnchorHTMLAttributes<HTMLAnchorElement> = {
    href,
    className: LINK_CLASS_NAME,
  };

  if (isExternalLink(href)) {
    props.target = "_blank";
    props.rel = "noopener noreferrer";
  }

  return props;
};

export default function ContactForm({ privacyLink, termsLink }: ContactFormProps) {
  const [status, setStatus] = useState<StatusMessage | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const valid = typeof form.checkValidity === "function" ? form.checkValidity() : true;
    if (!valid) {
      setStatus({ text: "Please complete the required fields.", kind: "error" });
      try {
        form.reportValidity?.();
      } catch (_error) {
        void _error;
      }
      return;
    }

    setStatus({ text: "Thanks! We'll be in touch soon.", kind: "success" });
  };

  const handleInput = () => {
    if (status) {
      setStatus(null);
    }
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) {
      return undefined;
    }

    const resize = () => {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    };

    resize();
    textarea.addEventListener("input", resize);
    window.addEventListener("resize", resize);

    return () => {
      textarea.removeEventListener("input", resize);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const statusClassName = [
    "pf-contact__status",
    status?.kind === "error" ? "is-error" : status?.kind === "success" ? "is-success" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form
      id={CONTACT_FORM_ID}
      aria-label="Contact form"
      action="#"
      method="post"
      className="pf-contact__form"
      onSubmit={handleSubmit}
      onInput={handleInput}
    >
      <div className="pf-contact__form-grid pf-contact__grid">
        {CONTACT_FIELD_CONFIG.map((field) => {
          if (field.kind === "text") {
            return (
              <TextField
                key={field.id}
                id={field.id}
                name={field.name}
                label={field.label}
                type={field.type}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                inputMode={field.inputMode}
                required={field.required}
                className={field.wrapperClassName}
              />
            );
          }

          if (field.kind === "select") {
            return (
              <SelectField
                key={field.id}
                id={field.id}
                name={field.name}
                label={field.label}
                placeholder={field.placeholder}
                options={field.options}
                required={field.required}
                className={field.wrapperClassName}
              />
            );
          }

          return (
            <TextareaField
              key={field.id}
              id={field.id}
              name={field.name}
              label={field.label}
              placeholder={field.placeholder}
              rows={field.rows}
              ref={field.name === "message" ? textareaRef : undefined}
              className={field.wrapperClassName}
            />
          );
        })}
      </div>

      <CheckboxField
        id="pf-contact-opt-in"
        name="newsletterOptIn"
        label="Add me to the newsletter and VIP alerts."
      />

      <div className="pf-contact__footer">
        <Button variant="primary" type="submit" aria-label="Submit contact form">
          Submit
        </Button>
        <p className="pf-contact__note">Rapid reply within 24 hours</p>
      </div>

      <div className="pf-contact__disclaimer" aria-label="Disclaimers">
        <p className="pf-contact__legal">
          This site is protected by reCAPTCHA and the Google{" "}
          <a {...getLinkProps(privacyLink)}>Privacy Policy</a> and{" "}
          <a {...getLinkProps(termsLink)}>Terms of Service</a> apply.
        </p>
        <p className="pf-contact__legal">
          Through this form Party Fowl collects your name and email. Check out our{" "}
          <a {...getLinkProps(privacyLink)} aria-label="Privacy policy">
            privacy policy
          </a>{" "}
          for the full story on how we protect and manage your submitted data.
        </p>
      </div>

      <p
        role="status"
        aria-live="polite"
        aria-hidden={!status}
        className={statusClassName}
      >
        {status?.text ?? "\u00A0"}
      </p>
    </form>
  );
}
