/**
 * The About page bio. Built from v1's About intro (CONTENT_INVENTORY section 3), cut down and kept to facts
 * already on the site. TODO: Patricia confirms the wording.
 */
export const bio: string[] = [
  "I'm Pat, a Computer Engineering graduate from the University of Rizal System. I build clean, friendly websites with HTML, CSS, JavaScript and WordPress.",
  "For our thesis, my team built a campus event booking system, and I worked on the React front end. I keep practising with Frontend Mentor challenges and WordPress builds, and I'm looking for my first web developer role.",
];

/** Quick facts beside the bio, for readers who skim. Every value repeats something stated elsewhere on the site. */
export const quickFacts: { label: string; value: string }[] = [
  { label: "Degree", value: "BS Computer Engineering, 2025" },
  { label: "Works with", value: "HTML, CSS, JavaScript, WordPress" },
  // Mirrors the current timeline milestone. TODO: update with the Accenture TODOs below.
  { label: "Now", value: "Content Moderator at Accenture" },
  // Mirrors profile.availability. TODO: Patricia confirms she wants this shown.
  { label: "Looking for", value: "A junior web developer role" },
];

export type Certification = { title: string; issuer: string; date: string };

/** From v1 and the CV. */
export const certifications: Certification[] = [
  { title: "NC II Computer System Servicing", issuer: "TESDA", date: "Jun 2025" },
  { title: "OJT Completion Certificate", issuer: "Energy Regulatory Commission", date: "Jul 2024" },
];

export type MilestoneKind = "education" | "training" | "certification" | "work";

export type Milestone = {
  kind: MilestoneKind;
  /** Shown as written. Use an en dash for ranges. */
  period: string;
  title: string;
  org: string;
  /** One short line. Leave out rather than guess. */
  note?: string;
  /** Marks the milestone that is still going on. */
  current?: boolean;
};

/**
 * Patricia's timeline, oldest first so it reads as a journey on Home. The About page shows it newest first.
 * Sources: the v1 CV for education, OJT and TESDA; the user (2026-12-17) for Accenture.
 */
export const timeline: Milestone[] = [
  {
    kind: "education",
    period: "Aug 2021 – Jun 2025",
    title: "BS Computer Engineering",
    org: "University of Rizal System, Antipolo Campus",
    note: "Capstone: the URSAC Event Booking System, as front-end developer.",
  },
  {
    kind: "training",
    period: "Jun – Jul 2024",
    title: "On-the-job training",
    org: "Energy Regulatory Commission",
    // TODO: one line on what she did. The CV has two bullets (reporting website bugs; PC setup and troubleshooting). Confirm before use.
  },
  {
    kind: "certification",
    period: "Jun 2025",
    title: "NC II Computer System Servicing",
    org: "TESDA",
  },
  {
    kind: "work",
    period: "May 2026 – Present",
    title: "Content Moderator",
    // TODO: confirm Accenture can be named publicly, add one line on the work, and update the end date if she resigns.
    org: "Accenture",
    current: true,
  },
];

export type Hobby = {
  title: string;
  line: string;
  icon: "book" | "gamepad" | "palette" | "film";
};

/** From v1's hobbies paragraph, cut down, with movies and Valorant added by the user (2026-12-17). TODO: Patricia confirms the wording. */
export const hobbies: Hobby[] = [
  {
    title: "Anime and manga",
    line: "Shoujo, action, mystery and thriller, from Akatsuki no Yona to Umamusume.",
    icon: "book",
  },
  {
    title: "Games",
    line: "Genshin Impact, Honkai: Star Rail, Wuthering Waves and Valorant.",
    icon: "gamepad",
  },
  {
    title: "Drawing chibis",
    line: "Small, round characters with big expressions.",
    icon: "palette",
  },
  {
    title: "Movies",
    line: "Marvel films and horror movies.",
    icon: "film",
  },
];
