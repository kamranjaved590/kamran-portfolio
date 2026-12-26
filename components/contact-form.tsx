"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * Contact form with plain React state + native browser validation.
 * No backend or API key is needed: "Send via Email" opens the visitor's
 * own email app with everything prefilled, and "Send via WhatsApp" opens
 * a prefilled WhatsApp chat. The visitor just presses send there.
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
  const [notice, setNotice] = useState<string | null>(null);

  const set = (name: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));

  // Returns true when the form is valid and ready to send.
  function checkForm() {
    if (values.company) return false; // spam bot caught by honeypot
    const found = validate(values);
    setErrors(found);
    return Object.keys(found).length === 0;
  }

  // The message text shared by the email and WhatsApp options.
  function messageText() {
    return [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      "",
      values.message.trim(),
    ].join("\n");
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!checkForm()) return;
    // Open the visitor's email app, addressed to Kamran and prefilled.
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(messageText());
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setNotice(
      "Your email app should open with the message ready — just press Send there and it will reach me. If nothing opened, you can email me directly or use WhatsApp below.",
    );
  }

  function sendViaWhatsApp() {
    if (!checkForm()) return;
    const text = encodeURIComponent(`${values.subject.trim()}\n\n${messageText()}`);
    window.open(`${site.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
    setNotice(
      "WhatsApp should open with the message ready — just press Send there and it will reach me.",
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
          className="flex items-start gap-3 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm leading-relaxed text-foreground"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
          <p>{notice}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <Mail aria-hidden /> Send via Email
        </Button>
        <Button
          type="button"
          size="lg"
          variant="outline"
          onClick={sendViaWhatsApp}
          className="w-full sm:w-auto"
        >
          <MessageCircle aria-hidden /> Send via WhatsApp
        </Button>
      </div>
    </form>
  );
}
