"use client";

import { useRef, useState } from "react";
import { ApiError } from "@/lib/api/client";
import { submitContact } from "@/lib/api/contact";
import { btnPrimary } from "@/lib/ui";
import { limits, validateContact, type ContactErrors } from "@/lib/validation";

const empty = { name: "", email: "", subject: "", message: "", website: "" };
type Field = keyof ContactErrors;
type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const inputClass =
  "mt-2 w-full rounded-lg border border-line bg-panel px-4 py-3 text-mist placeholder:text-slate/60 aria-[invalid=true]:border-red-400";

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const inFlight = useRef(false); // blocks duplicate submits even before React re-renders
  const formRef = useRef<HTMLFormElement>(null);

  const set = (field: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (field !== "website" && errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const focusFirst = (errs: ContactErrors) => {
    const first = (["name", "email", "subject", "message"] as const).find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (inFlight.current) return;

    const clientErrors = validateContact(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus({ kind: "idle" });
      focusFirst(clientErrors);
      return;
    }

    inFlight.current = true;
    setErrors({});
    setStatus({ kind: "submitting" });
    try {
      const res = await submitContact({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        website: values.website,
      });
      setStatus({ kind: "success", message: res.message });
      setValues(empty);
    } catch (err) {
      const api = err instanceof ApiError ? err : null;
      if (api?.details) {
        const serverErrors: ContactErrors = {};
        for (const f of ["name", "email", "subject", "message"] as const) {
          const msg = api.details[f]?.[0];
          if (msg) serverErrors[f] = msg;
        }
        setErrors(serverErrors);
        focusFirst(serverErrors);
      }
      setStatus({
        kind: "error",
        message: api?.message ?? "Your message was not sent. Please try again.",
      });
    } finally {
      inFlight.current = false;
    }
  }

  const submitting = status.kind === "submitting";
  const field = (name: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium">{label}</label>
      <input
        id={name}
        name={name}
        value={values[name]}
        onChange={set(name)}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        aria-required="true"
        className={inputClass}
        disabled={submitting}
        {...props}
      />
      {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-sm text-red-300">{errors[name]}</p>}
    </div>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={submitting}>
      {field("name", "Name", { type: "text", autoComplete: "name", maxLength: limits.name })}
      {field("email", "Email", { type: "email", autoComplete: "email", maxLength: 254 })}
      {field("subject", "Subject", { type: "text", maxLength: limits.subject })}

      <div>
        <label htmlFor="message" className="block text-sm font-medium">Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={set("message")}
          maxLength={limits.message}
          aria-required="true"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : "message-count"}
          className={inputClass}
          disabled={submitting}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm text-red-300">{errors.message}</p>
        ) : (
          <p id="message-count" className="mt-1.5 text-sm text-slate">{values.message.length} / {limits.message}</p>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
        </label>
      </div>

      <button type="submit" className={btnPrimary} disabled={submitting}>
        {submitting ? "Sending…" : "Send message"}
      </button>

      <div aria-live="polite">
        {status.kind === "success" && (
          <p role="status" className="rounded-lg border border-glow/40 bg-glow/10 px-4 py-3 text-mist">{status.message}</p>
        )}
        {status.kind === "error" && (
          <p role="alert" className="rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-red-200">{status.message}</p>
        )}
      </div>
    </form>
  );
}
