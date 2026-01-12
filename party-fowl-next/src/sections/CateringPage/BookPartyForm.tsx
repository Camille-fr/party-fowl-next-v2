'use client';

import { useState, type FormEvent, type CSSProperties } from "react";

import Button from "@/components/ui/Button";
import type {
  CateringFormBlock,
  CateringFormField,
} from "@/lib/catering/catering.mock";

const inputStyles =
  "w-full rounded-[22px] border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white placeholder:text-white/60 transition focus:border-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7dc3b8]/50";

const labelBase = "flex flex-col gap-2 text-[0.65rem] uppercase tracking-[0.4em] text-white/60";

const textareaStyles = `${inputStyles} min-h-[140px] resize-none`;

const descriptionClamp: CSSProperties = {
  display: "-webkit-box",
  WebkitLineClamp: 4,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
};

type BookPartyFormProps = {
  form: CateringFormBlock;
  anchorId: string;
};

export default function BookPartyForm({ form, anchorId }: BookPartyFormProps) {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");
  const isSubmitted = status === "submitted";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitted");
    event.currentTarget.reset();
  };

  const renderField = (field: CateringFormField) => {
    const baseProps = {
      id: field.name,
      name: field.name,
      required: field.required,
      placeholder: field.placeholder ?? "",
      "aria-required": field.required,
      autoComplete: field.type === "email" ? "email" : "off",
    };

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            {...baseProps}
            rows={4}
            className={textareaStyles}
            aria-label={field.label}
          />
        );
      case "select":
        return (
          <select
            {...baseProps}
            className={inputStyles}
            aria-label={field.label}
            defaultValue=""
          >
            <option value="" disabled>
              {field.placeholder ?? "Select an option"}
            </option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      default:
        return (
          <input
            {...baseProps}
            type={field.type}
            className={inputStyles}
            aria-label={field.label}
          />
        );
    }
  };

  return (
    <section
      id={anchorId}
      aria-label="Book a party form"
      className="mx-auto w-full max-w-5xl space-y-6 rounded-[32px] border border-white/10 bg-[#01030a]/90 p-6 shadow-[0_45px_120px_rgba(0,0,0,0.85)] sm:p-10"
      style={{ scrollMarginTop: "140px" }}
    >
      <div className="space-y-4">
        {form.eyebrow && (
          <p className="text-[0.75rem] uppercase tracking-[0.8em] text-white/50">{form.eyebrow}</p>
        )}
        <h2 className="text-3xl font-semibold uppercase tracking-[0.3em] text-white">
          {form.headline}
        </h2>
        <p className="text-sm text-white/65" style={descriptionClamp}>
          {form.body}
        </p>
      </div>
      <form className="grid gap-6" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-5 md:grid-cols-2">
          {form.fields.map((field) => {
            const labelClassName = field.fullWidth
              ? `${labelBase} md:col-span-2`
              : labelBase;

            return (
              <label key={field.name} className={labelClassName} htmlFor={field.name}>
                <span className="text-[0.7rem] text-white/60">{field.label}</span>
                {renderField(field)}
              </label>
            );
          })}
        </div>
        <div>
          <Button
            type="submit"
            variant={form.submitCTA.variant ?? "primary"}
            className={`w-full rounded-[26px] border border-white/20 px-6 py-4 text-[0.85rem] font-semibold uppercase tracking-[0.45em] shadow-[0_20px_70px_rgba(0,0,0,0.7)] transition hover:shadow-[0_25px_80px_rgba(255,0,143,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff87b7] ${
              isSubmitted ? "cursor-not-allowed opacity-60" : ""
            }`}
            disabled={isSubmitted}
          >
            {isSubmitted ? "Request Sent" : form.submitCTA.label}
          </Button>
        </div>
      </form>
      {isSubmitted && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-[24px] border border-white/20 bg-gradient-to-br from-[#120623]/90 via-[#05080f] to-[#01030a] px-4 py-4 text-[0.75rem] uppercase tracking-[0.45em] text-white/80 shadow-[0_30px_60px_rgba(255,74,157,0.35)]"
        >
          <p className="text-[0.8rem] font-semibold text-white">Thanks for the vibe check.</p>
          <p className="text-[0.65rem] text-[#ff8cb7]">
            The catering captain will reply within one business day with a curated plan.
          </p>
        </div>
      )}
      <div className="space-y-1 text-[0.65rem] uppercase tracking-[0.35em] text-white/50">
        {form.note && <p>{form.note}</p>}
        <p>We respond within one business day — info stays private.</p>
      </div>
    </section>
  );
}
