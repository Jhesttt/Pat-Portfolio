import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects } from "@/content/projects";
import { revealDelay } from "@/lib/reveal";

export function FeaturedProjects() {
  return (
    <section
      aria-labelledby="featured-title"
      className="mx-auto mt-3xl w-full max-w-6xl px-md md:mt-4xl md:px-lg"
    >
      <SectionHeading
        id="featured-title"
        intro="A thesis project, two WordPress builds and a coding challenge. Each one says what it is."
      >
        Featured projects
      </SectionHeading>
      <ul className="grid gap-lg md:grid-cols-2">
        {featuredProjects.map((project, i) => (
          <li key={project.slug} data-reveal style={revealDelay(i)}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <div className="mt-xl">
        <ButtonLink href="/projects" variant="secondary" icon={<ArrowRight size={20} strokeWidth={2} />}>
          See all projects
        </ButtonLink>
      </div>
    </section>
  );
}
