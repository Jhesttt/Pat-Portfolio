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
 * Patricia's timeline, oldest first so it reads as a journey. The About page (Phase 4) can reuse it.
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
