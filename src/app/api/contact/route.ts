import { Resend } from "resend";
import { CONTACT_LIMITS, type ContactResponse } from "@/lib/contact-rules";
import { contactSchema } from "@/lib/contact-schema";

/** Three short fields never come near this. Anything bigger is not from the form. */
const MAX_BODY_BYTES = 20_000;

/**
 * Sender address. Until Patricia verifies a domain in Resend, the shared onboarding address is the only option,
 * and Resend then delivers only to the email address that owns the Resend account (so CONTACT_TO_EMAIL must be it).
 */
const DEFAULT_FROM = "Portfolio contact form <onboarding@resend.dev>";

function reply(body: ContactResponse, status = 200) {
  return Response.json(body, { status });
}

/**
 * Sends a contact form message to Patricia through Resend.
 * Env: RESEND_API_KEY and CONTACT_TO_EMAIL (required), CONTACT_FROM_EMAIL (optional, needs a verified domain).
 * TODO (Phase 5): add a rate limit, for example a Vercel Firewall rule on POST /api/contact.
 */
export async function POST(request: Request) {
  // Only the site's own pages may post here.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return reply({ ok: false, error: "forbidden" }, 403);
  }

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return reply({ ok: false, error: "invalid" }, 413);
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return reply({ ok: false, error: "invalid" }, 400);
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return reply({ ok: false, error: "invalid" }, 400);
  }
  const { name, email, message, company, elapsedMs } = parsed.data;

  // Bots fill the hidden field or submit instantly. Tell them it worked so they don't retry, and send nothing.
  if (company || elapsedMs < CONTACT_LIMITS.minFillMs) {
    // Logged so a real message dropped by mistake shows up in the Vercel logs. No message text or sender details.
    console.warn(`Contact form: dropped as a bot (${company ? "honeypot filled" : `sent after ${elapsedMs} ms`}).`);
    return reply({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return reply({ ok: false, error: "not-configured" }, 503);
  }

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
    to,
    // Replying in the inbox goes straight to the sender.
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `${message}\n\n---\nFrom: ${name} <${email}>\nSent through the contact form on Patricia's portfolio.`,
  });

  if (error) {
    // Log the error type only. The message text and the sender's details stay out of the logs.
    console.error(`Contact form: Resend refused the message (${error.name}).`);
    return reply({ ok: false, error: "send-failed" }, 502);
  }

  console.info(`Contact form: sent through Resend (id ${data?.id ?? "unknown"}).`);
  return reply({ ok: true });
}
