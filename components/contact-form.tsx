"use client";

import { useState } from "react";
import { AlertCircle, Loader2, Send } from "lucide-react";
import { site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * Contact form with plain React state + native browser validation.
 * This replaced react-hook-form + zod (a lot of JS for one small form),
 * which keeps the mobile bundle light. Same look, same messages.
 */

type Values = { name: string; email: string; subject: string; message: string; company: string };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", email: "", subject: "", message: "", company: "" };

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (values.subject.trim().length < 3) errors.subject = "Please add a short subject (at least 3 characters).";
  if (values.message.trim().length < 10) errors.message = "Please write a message of at least 10 characters.";
  return errors;
}

const inputClass =
  "w-full rounded-2xl border border-white/12 bg-white/[0.05] min-h-12 px-4 py-3 text-base text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] placeholder:text-muted-foreground/70 backdrop-blur transition-all duration-300 hover:border-emerald-400/40 focus:-translate-y-px focus:border-emerald-400/70 focus:outline-none focus:ring-4 focus:ring-emerald-400/20 focus:shadow-[0_0_28px_-10px_rgba(34,229,132,0.8)] aria-[invalid=true]:border-[#ff2d55]/70";

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const set = (name: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (values.company) return; // spam bot caught by honeypot
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    // TODO: connect an email service (e.g. Resend / Formspree) here once configured.
    // Until then we are honest instead of faking a successful submission.
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSending(false);
    setNotice(
      "Thanks for writing! The email service is not connected yet, so your message was not sent. Please reach me on LinkedIn for now — I reply there.",
    );
  }

  const field = (
    name: "name" | "email" | "subject",
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        value={values[name]}
        onChange={set(name)}
        aria-invalid={errors[name] ? "true" : "false"}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        className={inputClass}
        {...props}
      />
      {errors[name] ? (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm text-[#ff5c7a]">
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="relative min-w-0 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
        {field("name", "Your Name", { placeholder: "e.g. Ahmed Khan", autoComplete: "name" })}
        {field("email", "Your Email", {
          type: "email",
          placeholder: "you@company.com",
          autoComplete: "email",
        })}
      </div>
      {field("subject", "Subject", { placeholder: "Frontend Developer opportunity" })}
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell me about the role or project…"
          value={values.message}
          onChange={set("message")}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputClass, "resize-y")}
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="mt-1.5 text-sm text-[#ff5c7a]">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot spam trap — real visitors never see or fill this field. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
      </div>

      {notice ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[#ff2d55]/40 bg-[#ff2d55]/10 px-4 py-3 text-sm leading-relaxed text-foreground"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#ff5c7a]" aria-hidden />
          <p>
            {notice}{" "}
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Message me on LinkedIn
            </a>
          </p>
        </div>
      ) : null}

      <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
        {sending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            <Send aria-hidden /> Send Message
          </>
        )}
      </Button>
    </form>
  );
}
