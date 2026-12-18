import { z } from "zod";
import { CONTACT_LIMITS } from "@/lib/contact-rules";

// Line breaks would let a name rewrite the email subject, so names stay on one line.
const singleLine = /^[^\r\n]*$/;

/** Server-side validation for /api/contact. Only the route handler imports this, so zod never ships to the browser. */
export const contactSchema = z.object({
  name: z.string().trim().min(1).max(CONTACT_LIMITS.nameMax).regex(singleLine),
  email: z.string().trim().max(CONTACT_LIMITS.emailMax).pipe(z.email()),
  message: z.string().trim().min(CONTACT_LIMITS.messageMin).max(CONTACT_LIMITS.messageMax),
  company: z.string().max(200).default(""),
  elapsedMs: z.number().int().nonnegative(),
});
