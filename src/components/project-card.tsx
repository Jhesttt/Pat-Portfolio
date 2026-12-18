import { Code, ExternalLink, Info } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Project } from "@/content/projects";
import { revealDelay } from "@/lib/reveal";

/** Two columns from md up. Each card fades up on scroll, staggered by its position. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-lg md:grid-cols-2">
      {projects.map((project, i) => (
        <li key={project.slug} data-reveal style={revealDelay(i)}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}

/** A project with its screenshot, honest status, tech, a one-line summary and any links. */
export function ProjectCard({ project }: { project: Project }) {
  const image = project.images[0];
  const { github, live } = project.links;
  return (
    <Card as="article" flush className="flex h-full flex-col">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
          className="aspect-[2/1] w-full object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col gap-3 p-lg">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="status">{project.status}</Badge>
          <ul aria-label="Technologies" className="contents">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Badge tone="tech">{tech}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.role ? (
          <p className="text-body-sm text-ink-soft">
            <span className="font-bold text-ink">Role:</span> {project.role}
          </p>
        ) : null}
        {project.note ? (
          <p className="flex items-start gap-2 text-body-sm text-ink-soft">
            <Info aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0" />
            {project.note}
          </p>
        ) : null}
        {github || live ? (
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {github ? (
              <ButtonLink
                href={github.href}
                variant="secondary"
                size="sm"
                icon={<Code size={18} strokeWidth={2} />}
              >
                {github.label}
              </ButtonLink>
            ) : null}
            {live ? (
              <ButtonLink
                href={live}
                variant="secondary"
                size="sm"
                icon={<ExternalLink size={18} strokeWidth={2} />}
              >
                Live site
              </ButtonLink>
            ) : null}
          </div>
        ) : null}
      </div>
    </Card>
  );
}
