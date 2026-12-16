export type ProjectStatus = "Thesis project" | "Practice project" | "Personal project" | "Live";

export type Project = {
  slug: string;
  title: string;
  /** One sentence, 25 words or fewer. */
  summary: string;
  tech: string[];
  status: ProjectStatus;
  /** Patricia's actual role. Never guessed. */
  role?: string;
  /** A short honest note shown on the card, for example that a live site was retired. */
  note?: string;
  links: { github?: { href: string; label: string }; live?: string };
  images: { src: string; alt: string; width: number; height: number }[];
  featured: boolean;
  year?: number;
};

/**
 * The four featured projects, in display order: the two tall cards (URSAC, Rating) first, then the two wide screenshots. Phase 3 adds the other four (Honeyworks, Blog Preview Card, Order Summary, Results Summary).
 * Screenshots come from the v1 source folders, converted to WebP.
 */
export const projects: Project[] = [
  {
    slug: "ursac-event-booking-system",
    title: "URSAC Event Booking System",
    summary:
      "A campus event booking web app built as a team thesis project, where Patricia worked on the React front end.",
    // The team stack also includes Node.js, Express and MySQL, which teammates handled.
    tech: ["HTML", "CSS", "JavaScript", "React"],
    status: "Thesis project",
    role: "Front-end developer",
    note: "The live site has been retired. These are screenshots.",
    links: {
      // The repo is a team repo: commits were made from one shared account, so its history does not show individual work.
      github: { href: "https://github.com/ArevsTricia/event-booking-system", label: "Team repo on GitHub" },
    },
    images: [
      {
        src: "/projects/ursac-event-booking.webp",
        alt: "Home page of the URSAC Event Booking System with a blue header, a welcome card and a \"No upcoming events\" banner.",
        width: 1200,
        height: 569,
      },
    ],
    featured: true,
  },
  {
    slug: "interactive-rating-component",
    title: "Interactive Rating Component",
    summary:
      "A responsive rating card built with HTML, CSS and JavaScript, from a Frontend Mentor challenge.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Practice project",
    links: {
      github: { href: "https://github.com/ArevsTricia/Interactive-Rating-Component", label: "Code on GitHub" },
      live: "https://arevstricia.github.io/Interactive-Rating-Component/",
    },
    images: [
      {
        src: "/projects/rating-component.webp",
        alt: "A dark rating card asking \"How did we do?\" with five numbered buttons and an orange submit button.",
        width: 1200,
        height: 609,
      },
    ],
    featured: true,
  },
  {
    slug: "hinabiph",
    title: "HinabiPH",
    summary:
      "A practice online store for handwoven Filipino bags, built on WordPress with Elementor and WooCommerce.",
    // TODO: confirm HinabiPH is a practice brand and what was configured ("payment setup" in v1 is unconfirmed).
    tech: ["WordPress", "Elementor", "WooCommerce"],
    status: "Practice project",
    links: {},
    images: [
      {
        src: "/projects/hinabiph-home.webp",
        alt: "HinabiPH home page: a woven straw tote bag on an orange armchair with the headline \"Culture you can carry\".",
        width: 1200,
        height: 569,
      },
    ],
    featured: true,
  },
  {
    slug: "techblog",
    title: "TechBlog",
    // Wording agreed with the user on 2026-12-17.
    summary: "A responsive tech blog on WordPress, with custom layouts built from Kadence blocks.",
    tech: ["WordPress", "Kadence Blocks"],
    status: "Practice project",
    links: {},
    images: [
      {
        src: "/projects/techblog-home.webp",
        alt: "TechBlog home page with a featured article about free tech tools for students and a sidebar of technology posts.",
        width: 1200,
        height: 572,
      },
    ],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
