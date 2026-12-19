/**
 * The About page bio. Built from v1's About intro (CONTENT_INVENTORY section 3), cut down and kept to facts
 * already on the site. Approved by Patricia 2026-12-19.
 */
export const bio: string[] = [
  "I'm Pat, a Computer Engineering graduate from the University of Rizal System. I build clean, friendly websites with HTML, CSS, JavaScript and WordPress.",
  "For our thesis, my team built a campus event booking system, and I worked on the React front end. I keep practising with Frontend Mentor challenges and WordPress builds, and I'm looking for my first web developer role.",
];

/** Quick facts beside the bio, for readers who skim. Every value repeats something stated elsewhere on the site. */
export const quickFacts: { label: string; value: string }[] = [
  { label: "Degree", value: "BS Computer Engineering, 2025" },
  { label: "Works with", value: "HTML, CSS, JavaScript, WordPress" },
  // Mirrors the current timeline milestone.
  { label: "Now", value: "Trust & Safety New Associate at Accenture" },
  // Mirrors profile.availability.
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
 * Sources: the v1 CV for education and TESDA; Patricia via the user (2026-12-19) for the OJT and Accenture lines.
 * Fuller work details for the CV live in PROJECT_BRIEF.md section 3.1, outside the repo.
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
    note: "Reported website bugs, set up and troubleshot PCs and printers, and resolved PC support tickets.",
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
    // Matches the CV (2026-12-19): her official title, with the analyst function she asked to show in brackets.
    title: "Trust & Safety New Associate (Data Analyst)",
    org: "Accenture",
    // The data is confidential, so the line stays general. TODO: update the end date if she resigns.
    note: "Handles about 800 confidential data items a day, and as technical point of contact for a 25-person team, tracks its issues, clears blockers and routes each issue to the team that owns it.",
    current: true,
  },
];

export type Hobby = {
  title: string;
  line: string;
  icon: "book" | "gamepad" | "palette" | "film";
};

/** From v1's hobbies paragraph, cut down, with movies and Valorant added by the user (2026-12-17). Approved by Patricia 2026-12-19. */
export const hobbies: Hobby[] = [
  {
    title: "Anime and manga",
    line: "Shoujo, action, mystery and thriller, from Akatsuki no Yona to Umamusume.",
    icon: "book",
  },
  {
    title: "Games",
    line: "Genshin Impact, Honkai: Star Rail, Wuthering Waves, Valorant and more.",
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
