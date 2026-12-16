/** Social links, taken from the v1 site and CV. GitHub was missing from v1 and comes from the CV. */
export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/patricia-arevalo-164524371/" },
  { label: "GitHub", href: "https://github.com/ArevsTricia" },
  // TODO: Patricia decides whether Facebook stays. LinkedIn and GitHub matter most for job hunting.
  { label: "Facebook", href: "https://www.facebook.com/arevs.tricia" },
] as const;

/**
 * The CV download. `href` stays null until the new CV arrives, and the buttons then show "CV coming soon".
 * The CV PDF may carry a phone number and email (decision 2026-12-17). Pages never do.
 * TODO: add the PDF under public/ (or host it elsewhere) and set href, for example "/patricia-arevalo-cv.pdf".
 */
export const cv: { href: string | null; fileName: string } = {
  href: null,
  fileName: "Patricia-Arevalo-CV.pdf",
};
