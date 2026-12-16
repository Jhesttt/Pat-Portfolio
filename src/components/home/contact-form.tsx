"use client";

import { Info, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { TextAreaField, TextField } from "@/components/ui/field";
import { socialLinks } from "@/content/links";

type FieldName = "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!String(data.get("name") ?? "").trim()) errors.name = "Please tell me your name.";
  const email = String(data.get("email") ?? "").trim();
  if (!email) errors.email = "Please add your email so I can reply.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "That email looks incomplete. Try name@example.com.";
  const message = String(data.get("message") ?? "").trim();
  if (!message) errors.message = "Please write a short message.";
  else if (message.length < 10) errors.message = "A few more words, please. At least 10 characters.";
  return errors;
}

/**
 * UI only (Phase 2). It validates in the browser, but nothing is sent yet.
 * TODO (Phase 4): post to a route handler that validates with zod, checks the honeypot and sends through Resend.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validate(new FormData(form));
    setErrors(found);
    setSubmitted(false);

    const first = (["name", "email", "message"] as const).find((field) => found[field]);
    if (first) {
      // Move focus to the first problem so keyboard and screen reader users land on it.
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSubmitted(true);
  }

  const linkedin = socialLinks.find((link) => link.label === "LinkedIn");

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-lg" aria-label="Contact form">
      <TextField
        id="contact-name"
        name="name"
        label="Name"
        autoComplete="name"
        placeholder="Your name…"
        error={errors.name}
      />
      <TextField
        id="contact-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        spellCheck={false}
        placeholder="you@example.com"
        help="Only used to reply to you."
        error={errors.email}
      />
      <TextAreaField
        id="contact-message"
        name="message"
        label="Message"
        placeholder="Tell me about the role or project…"
        error={errors.message}
      />

      {/* Honeypot: people never see or reach it, but bots fill it in. The server will reject any value here. */}
      <div className="sr-only" inert>
        <label htmlFor="contact-company">Leave this field empty</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col items-start gap-md">
        <Button type="submit" icon={<Send size={20} strokeWidth={2} />}>
          Send message
        </Button>
        {submitted ? (
          <p
            role="status"
            className="flex items-start gap-2 rounded-md bg-surface-petal px-4 py-3 text-body-sm font-semibold text-ink"
          >
            <Info aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0" />
            <span>
              Thanks! Sending isn&rsquo;t switched on yet, so please{" "}
              {linkedin ? (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-accent-rose underline underline-offset-2"
                >
                  message me on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                "reach out on LinkedIn"
              )}{" "}
              for now.
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
