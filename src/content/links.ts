/** Social links, taken from the v1 site and CV. GitHub was missing from v1 and comes from the CV. */
export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/patricia-arevalo-164524371/" },
  { label: "GitHub", href: "https://github.com/ArevsTricia" },
  // Patricia chose to keep Facebook (2026-12-19).
  { label: "Facebook", href: "https://www.facebook.com/arevs.tricia" },
] as const;

/**
 * The CV download. With `href` null the buttons show a disabled "CV coming soon".
 * The CV PDF carries a phone number and email (decision 2026-12-17). Pages never do.
 * The PDF is built outside the repo (workspace CV/source, `node build.js`) and copied here. Added 2026-12-19.
 */
export const cv: { href: string | null; fileName: string } = {
  href: "/patricia-arevalo-cv.pdf",
  fileName: "Patricia-Arevalo-CV.pdf",
};
