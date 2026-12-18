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
 * Display order. The four featured projects come first: the two tall cards (URSAC, Rating), then the two wide screenshots.
 * The other four appear only on /projects.
 * Featured screenshots come from the v1 source folders. The other four were captured from their live GitHub Pages sites on 2026-12-19 at 1200x600.
 * All are WebP.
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
      "A sample online store for a practice brand of handwoven Filipino bags, built on WordPress with Elementor and WooCommerce.",
    // Confirmed 2026-12-19: HinabiPH is a practice brand Patricia made up for this sample project, not a client.
    // v1's "payment setup" claim is unconfirmed, so the summary leaves it out.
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
  {
    slug: "honeyworks-fan-page",
    title: "HoneyWorks Fan Page",
    summary:
      "Patricia's first web page, built in her sophomore year of college: a fan site for the Japanese music group HoneyWorks, with galleries and music videos.",
    // TODO: confirm with Patricia that she wants a fan page in a job portfolio. The artwork belongs to HoneyWorks.
    tech: ["HTML", "CSS"],
    status: "Personal project",
    note: "A fan page. The artwork belongs to HoneyWorks.",
    links: {
      github: { href: "https://github.com/ArevsTricia/HoneyWorks", label: "Code on GitHub" },
      live: "https://arevstricia.github.io/HoneyWorks/",
    },
    images: [
      {
        src: "/projects/honeyworks.webp",
        alt: "HoneyWorks fan page header: the group's logo over an anime illustration of a wedding party under a flower arch.",
        width: 1200,
        height: 600,
      },
    ],
    featured: false,
  },
  {
    slug: "blog-preview-card",
    title: "Blog Preview Card",
    summary: "A blog preview card with a bold offset shadow, from a Frontend Mentor challenge.",
    tech: ["HTML", "CSS"],
    status: "Practice project",
    links: {
      github: { href: "https://github.com/ArevsTricia/Blog-preview-card", label: "Code on GitHub" },
      live: "https://arevstricia.github.io/Blog-preview-card/",
    },
    images: [
      {
        src: "/projects/blog-preview-card.webp",
        alt: "A white blog card on a yellow background with a \"Learning\" tag, the title \"HTML & CSS foundations\" and an author avatar.",
        width: 1200,
        height: 600,
      },
    ],
    featured: false,
  },
  {
    slug: "order-summary",
    title: "Order Summary",
    summary: "A checkout card for a music subscription plan, from a Frontend Mentor challenge.",
    tech: ["HTML", "CSS"],
    status: "Practice project",
    links: {
      github: { href: "https://github.com/ArevsTricia/Order-Summary", label: "Code on GitHub" },
      live: "https://arevstricia.github.io/Order-Summary/",
    },
    images: [
      {
        src: "/projects/order-summary.webp",
        alt: "An order summary card with a dancing figure illustration, an annual plan at $59.99 a year and a purple \"Proceed to Payment\" button.",
        width: 1200,
        height: 600,
      },
    ],
    featured: false,
  },
  {
    slug: "results-summary",
    title: "Results Summary",
    summary: "A test results card showing an overall score and four category scores, from a Frontend Mentor challenge.",
    tech: ["HTML", "CSS"],
    status: "Practice project",
    links: {
      github: { href: "https://github.com/ArevsTricia/Result-Summary", label: "Code on GitHub" },
      live: "https://arevstricia.github.io/Result-Summary/",
    },
    images: [
      {
        src: "/projects/results-summary.webp",
        alt: "A two-panel results card: a purple panel with a score of 76 out of 100, and a summary of reaction, memory, verbal and visual scores.",
        width: 1200,
        height: 600,
      },
    ],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);
