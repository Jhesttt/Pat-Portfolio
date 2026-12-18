import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ProjectGrid } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { GutterBlob, GutterLayer } from "@/components/ui/blob";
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
        {/* Two background blobs in the page margins: this floating pair, and one still blob lower on the left. */}
        <GutterLayer>
          <GutterBlob
            side="right"
            width={18}
            tone="blush"
            className="top-2xl h-52"
            small="sky"
            smallClassName="-bottom-5 -left-8 size-20"
            float
          />
        </GutterLayer>
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-md px-md pb-xl pt-2xl md:px-lg md:pt-3xl motion-safe:animate-rise">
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
        <GutterLayer>
          <GutterBlob side="left" width={13} tone="mist" className="top-[30%] h-60" />
        </GutterLayer>
        <SectionHeading
          id="more-title"
          intro="Three Frontend Mentor challenges in HTML and CSS, and the very first web page I made."
        >
          Smaller builds
        </SectionHeading>
        <ProjectGrid projects={moreProjects} />
      </section>

      <section aria-labelledby="next-title" className="mx-auto mt-3xl w-full max-w-6xl px-md md:mt-4xl md:px-lg">
        <div data-reveal style={revealDelay(0)}>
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
