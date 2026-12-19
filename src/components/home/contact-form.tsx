"use client";

import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { TextAreaField, TextField } from "@/components/ui/field";
import { socialLinks } from "@/content/links";
import { CONTACT_LIMITS, EMAIL_PATTERN, type ContactPayload, type ContactResponse } from "@/lib/contact-rules";

type FieldName = "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "failed" | "not-configured";

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  if (!name) errors.name = "Please tell me your name.";
  else if (name.length > CONTACT_LIMITS.nameMax) errors.name = `Please keep your name under ${CONTACT_LIMITS.nameMax} characters.`;
  const email = String(data.get("email") ?? "").trim();
  if (!email) errors.email = "Please add your email so I can reply.";
  else if (!EMAIL_PATTERN.test(email) || email.length > CONTACT_LIMITS.emailMax)
    errors.email = "That email looks incomplete. Try name@example.com.";
  const message = String(data.get("message") ?? "").trim();
  if (!message) errors.message = "Please write a short message.";
  else if (message.length < CONTACT_LIMITS.messageMin)
    errors.message = `A few more words, please. At least ${CONTACT_LIMITS.messageMin} characters.`;
  else if (message.length > CONTACT_LIMITS.messageMax)
    errors.message = `That's a lot to read! Please keep it under ${CONTACT_LIMITS.messageMax} characters.`;
  return errors;
}

const linkedin = socialLinks.find((link) => link.label === "LinkedIn");

function LinkedInLink({ children }: { children: string }) {
  if (!linkedin) return <>{children}</>;
  return (
    <a
      href={linkedin.href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold text-accent-rose underline underline-offset-2"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/**
 * Validates in the browser, then posts to /api/contact, which validates again with zod, checks the honeypot and
 * fill time, and sends through Resend. If sending fails, the message points people to LinkedIn instead.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const shownAt = useRef(0);

  useEffect(() => {
    shownAt.current = performance.now();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);

    const first = (["name", "email", "message"] as const).find((field) => found[field]);
    if (first) {
      setStatus("idle");
      // Move focus to the first problem so keyboard and screen reader users land on it.
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const payload: ContactPayload = {
      name: String(data.get("name")).trim(),
      email: String(data.get("email")).trim(),
      message: String(data.get("message")).trim(),
      company: String(data.get("contact_hp") ?? ""),
      elapsedMs: Math.round(performance.now() - shownAt.current),
    };

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ContactResponse;
      if (result.ok) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus(result.error === "not-configured" ? "not-configured" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  const sending = status === "sending";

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

      {/* Honeypot: people never see or reach it, but bots fill it in. The server quietly drops any message that has it.
          Its name means nothing to browser autofill: as "company" (an organization field), Chrome could fill it and
          silently drop a real message. */}
      <div className="sr-only" inert>
        <label htmlFor="contact-hp">Leave this field empty</label>
        <input id="contact-hp" name="contact_hp" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col items-start">
        {/* aria-disabled, not disabled, while sending: a disabled button drops keyboard focus to the page. */}
        <Button
          type="submit"
          aria-disabled={sending}
          className={sending ? "cursor-progress opacity-80" : ""}
          icon={<Send size={20} strokeWidth={2} />}
        >
          {sending ? "Sending…" : "Send message"}
        </Button>

        {/* Always in the page, so screen readers announce the message when it appears. */}
        <div aria-live="polite" className="w-full">
          {status === "sent" ? (
            <p className="mt-md flex items-start gap-2 rounded-md bg-surface-mist px-4 py-3 text-body-sm font-semibold text-ink">
              <CircleCheck aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-success" />
              <span>Thanks, your message is on its way! I&rsquo;ll reply to the email you gave.</span>
            </p>
          ) : null}
          {status === "failed" || status === "not-configured" ? (
            <p className="mt-md flex items-start gap-2 rounded-md bg-surface-petal px-4 py-3 text-body-sm font-semibold text-ink">
              <CircleAlert aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-danger" />
              <span>
                {status === "not-configured"
                  ? "Sorry, the form can't send messages right now. "
                  : "Sorry, your message didn't send. Please try again in a moment, or "}
                {status === "not-configured" ? (
                  <>
                    Please <LinkedInLink>message me on LinkedIn</LinkedInLink> instead.
                  </>
                ) : (
                  <>
                    <LinkedInLink>message me on LinkedIn</LinkedInLink>.
                  </>
                )}
              </span>
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
