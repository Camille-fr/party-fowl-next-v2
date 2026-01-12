'use client';

import { FormEvent, useId, useState } from "react";

type NewsletterFormProps = {
  ariaLabel?: string;
  placeholder?: string;
  buttonLabel?: string;
  actionUrl?: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

const DEFAULTS = {
  ariaLabel: "Newsletter signup",
  placeholder: "Enter your email",
  buttonLabel: "Get Updates",
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterFormClient({
  ariaLabel = DEFAULTS.ariaLabel,
  placeholder = DEFAULTS.placeholder,
  buttonLabel = DEFAULTS.buttonLabel,
  actionUrl,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const inputId = useId();
  const feedbackId = `${inputId}-feedback`;

  const isSubmitting = status === "submitting";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");
    setMessage(null);

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setStatus("error");
      setMessage("Please enter your email to stay in the flock.");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus("error");
      setMessage("That doesn't look like a valid email address.");
      return;
    }

    setStatus("submitting");

    try {
      await new Promise((resolve) => setTimeout(resolve, 220));
      console.log("newsletter signup", { email: trimmedEmail, actionUrl });
      setEmail("");
      setStatus("success");
      setMessage("You're on the list—keep an eye on your inbox.");
    } catch (error) {
      console.error("Newsletter signup failed", error);
      setStatus("error");
      setMessage("Something went wrong. Please try again in a moment.");
    }
  };

  return (
    <form className="newsletter" aria-label={ariaLabel} onSubmit={handleSubmit}>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <input
        id={inputId}
        name="email"
        type="email"
        placeholder={placeholder}
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
        aria-describedby={message ? feedbackId : undefined}
        className="transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7dc3b8]"
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-pill btn-locations"
      >
        {isSubmitting ? "Sending..." : buttonLabel}
      </button>
      {message && (
        <p
          id={feedbackId}
          className={`text-xs ${status === "error" ? "text-rose-400" : "text-emerald-300"}`}
          aria-live="polite"
        >
          {message}
        </p>
      )}
    </form>
  );
}
