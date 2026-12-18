/**
 * Limits shared by the contact form (browser checks) and the route handler (zod checks), so both always agree.
 * No zod import here: the form imports this file and should not ship the validator to the browser.
 */
export const CONTACT_LIMITS = {
  nameMax: 100,
  emailMax: 254,
  messageMin: 10,
  messageMax: 5000,
  /** Submissions faster than this are treated as bots. People take longer than 3 seconds to fill in three fields. */
  minFillMs: 3000,
} as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** What the form posts to /api/contact. */
export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  /** The honeypot. Always empty for people. */
  company: string;
  /** Milliseconds between the form appearing and the submit. */
  elapsedMs: number;
};

/** What /api/contact answers. `error` tells the form which message to show. */
export type ContactResponse = { ok: true } | { ok: false; error: "invalid" | "not-configured" | "send-failed" | "forbidden" };
