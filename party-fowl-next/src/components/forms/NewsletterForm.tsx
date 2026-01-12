'use client';

import { type FormEvent } from "react";

import Button from "@/components/ui/Button";

type NewsletterFormProps = {
  ariaLabel?: string;
  placeholder?: string;
  buttonLabel?: string;
};

const DEFAULTS = {
  ariaLabel: "Newsletter signup",
  placeholder: "Enter your email",
  buttonLabel: "Get Updates",
} as const;

export default function NewsletterForm({
  ariaLabel = DEFAULTS.ariaLabel,
  placeholder = DEFAULTS.placeholder,
  buttonLabel = DEFAULTS.buttonLabel,
}: NewsletterFormProps) {
  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form className="newsletter" aria-label={ariaLabel} onSubmit={handleNewsletterSubmit}>
      <input type="email" name="email" placeholder={placeholder} autoComplete="email" />
      <Button variant="secondary" type="submit">
        {buttonLabel}
      </Button>
    </form>
  );
}
