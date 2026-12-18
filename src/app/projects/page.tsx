import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ProjectGrid } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { Blob, BlobPair } from "@/components/ui/blob";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { socialLinks } from "@/content/links";
import { featuredProjects, moreProjects, projects, type ProjectStatus } from "@/content/projects";
import { revealDelay } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Eight web projects by Patricia Arevalo: a team thesis app, WordPress sites and Frontend Mentor challenges, each labelled for what it is.",
};

const statusLabels: Record<ProjectStatus, [singular: string, plural: string]> = {
  "Thesis project": ["thesis project", "thesis projects"],
  "Practice project": ["practice project", "practice projects"],
  "Personal project": ["personal project", "personal projects"],
  Live: ["live site", "live sites"],
};

/** Counted from the data, so the summary can never disagree with the cards. */
const statusCounts = Object.entries(
  projects.reduce<Partial<Record<ProjectStatus, number>>>((acc, p) => {
    acc[p.status] = (acc[p.status] ?? 0) + 1;
    return acc;
  }, {}),
) as [ProjectStatus, number][];

const linkedIn = socialLinks.find((link) => link.label === "LinkedIn");

export default function ProjectsPage() {
  return (
    <main id="main" className="flex-1 overflow-x-clip">
      <header className="relative isolate">
        {/* Blob pairs sit only in empty space beside headings, so they are hidden below lg (see BlobPair). */}
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-md px-md pb-xl pt-2xl md:px-lg md:pt-3xl motion-safe:animate-rise">
          <BlobPair
            big="blush"
            small="sky"
            className="right-lg top-2xl h-48 w-72 xl:right-24 xl:h-56 xl:w-80"
            smallClassName="-bottom-5 -left-8 size-20"
          />
          <h1 className="font-display text-h1">Projects</h1>
          <p className="max-w-[40rem] text-pretty text-body-lg">
            Everything I&rsquo;ve built so far, from a team thesis app to small coding challenges. Each card says what
            kind of project it is.
          </p>
          <ul aria-label="Projects by type" className="flex flex-wrap gap-2">
            {statusCounts.map(([status, count]) => (
              <li key={status}>
                <Badge tone="status">
                  {count} {statusLabels[status][count === 1 ? 0 : 1]}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* No blobs here: the header pair sits just above, and two clusters this close read as one crowded corner. */}
      <section aria-labelledby="featured-title" className="mx-auto w-full max-w-6xl px-md pt-xl md:px-lg">
        <SectionHeading
          id="featured-title"
          intro="The four that show the most: a React thesis app, two WordPress sites and a JavaScript challenge."
        >
          Featured
        </SectionHeading>
        <ProjectGrid projects={featuredProjects} />
      </section>

      <section
        aria-labelledby="more-title"
        className="relative isolate mx-auto mt-3xl w-full max-w-6xl px-md md:mt-4xl md:px-lg"
      >
        <BlobPair
          big="sky"
          small="petal"
          className="right-lg top-0 h-28 w-44 xl:right-32"
          smallClassName="-left-6 -top-4 size-14"
        />
        <SectionHeading
          id="more-title"
          intro="Three Frontend Mentor challenges in HTML and CSS, and the very first web page I made."
        >
          Smaller builds
        </SectionHeading>
        <ProjectGrid projects={moreProjects} />
      </section>

      <section aria-labelledby="next-title" className="mx-auto mt-3xl w-full max-w-6xl px-md md:mt-4xl md:px-lg">
        <div data-reveal style={revealDelay(0)} className="relative isolate">
          {/* Peeks out from behind the card's top-right corner. */}
          <Blob
            tone="mist"
            className="absolute -right-6 -top-8 -z-10 hidden size-24 opacity-80 motion-safe:animate-float lg:block"
          />
          <Card tone="lilac" className="flex flex-col items-start gap-md md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2">
              <h2 id="next-title" className="text-h3">
                Let&rsquo;s work together
              </h2>
              <p className="text-ink-soft">I&rsquo;m open to junior web developer roles. Send a message or find me on LinkedIn.</p>
            </div>
            <div className="flex flex-wrap gap-md">
              <ButtonLink href="/#contact" icon={<ArrowRight size={20} strokeWidth={2} />}>
                Say hello
              </ButtonLink>
              {linkedIn ? (
                <ButtonLink href={linkedIn.href} variant="secondary">
                  LinkedIn
                </ButtonLink>
              ) : null}
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
