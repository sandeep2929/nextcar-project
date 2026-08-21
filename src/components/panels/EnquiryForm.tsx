"use client";

import { useState, type FormEvent } from "react";

import { cn } from "@/lib/cn";

type Fields = {
  name: string;
  email: string;
  message: string;
};

const EMPTY: Fields = { name: "", email: "", message: "" };

/**
 * Small controlled form behind the "Enquiry" rail button. There is no backend
 * in this assignment, so submitting only validates and shows a success state.
 */
export function EnquiryForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [sent, setSent] = useState(false);

  function update(key: keyof Fields, value: string) {
    setFields((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Partial<Fields> = {};
    if (!fields.name.trim()) nextErrors.name = "Tell us who you are.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      nextErrors.email = "That email does not look right.";
    }
    if (fields.message.trim().length < 10) {
      nextErrors.message = "A little more detail helps.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSent(true);
    setFields(EMPTY);
  }

  if (sent) {
    return (
      <div className="nc-fade-up rounded-lg border border-card-border bg-card p-6 text-center">
        <p className="text-sm font-semibold text-ink">Enquiry received</p>
        <p className="mt-2 text-xs text-ink-muted">
          A specialist will reply within one working day.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-5 text-xs font-medium text-accent underline underline-offset-4"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Field
        id="enquiry-name"
        label="Full name"
        value={fields.name}
        error={errors.name}
        onChange={(value) => update("name", value)}
      />
      <Field
        id="enquiry-email"
        label="Email"
        type="email"
        value={fields.email}
        error={errors.email}
        onChange={(value) => update("email", value)}
      />
      <Field
        id="enquiry-message"
        label="What would you like to know?"
        multiline
        value={fields.message}
        error={errors.message}
        onChange={(value) => update("message", value)}
      />

      <button
        type="submit"
        className="w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5"
      >
        Send enquiry
      </button>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  error?: string;
  type?: string;
  multiline?: boolean;
  onChange: (value: string) => void;
};

function Field({
  id,
  label,
  value,
  error,
  type = "text",
  multiline = false,
  onChange,
}: FieldProps) {
  const shared = cn(
    "mt-2 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm text-ink",
    "placeholder:text-ink-faint transition-colors focus:border-accent focus:outline-none",
    error ? "border-accent" : "border-card-border",
  );

  return (
    <div>
      <label
        htmlFor={id}
        className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-faint"
      >
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          rows={4}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          className={cn(shared, "resize-none")}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          className={shared}
        />
      )}

      {error && <p className="mt-1.5 text-[11px] text-accent">{error}</p>}
    </div>
  );
}
