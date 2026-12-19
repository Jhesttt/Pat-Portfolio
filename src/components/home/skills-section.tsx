import { Blocks, Code, Database, LayoutTemplate, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/content/skills";
import { revealDelay } from "@/lib/reveal";

const icons: Record<string, LucideIcon> = {
  "Front end": Code,
  "CMS and page builders": LayoutTemplate,
  "Back end and data": Database,
  Tools: Wrench,
  "AI tools": Sparkles,
  "Low-code": Blocks,
};

export function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-title"
      className="mx-auto mt-3xl w-full max-w-6xl px-md md:mt-4xl md:px-lg"
    >
      <SectionHeading id="skills-title" intro="What I build with, grouped by the job it does.">
        Skills
      </SectionHeading>
      <ul className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.title] ?? Code;
          return (
            <li key={group.title} data-reveal style={revealDelay(i)}>
              <Card as="div" className="h-full">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-full bg-surface-petal text-ink"
                  >
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <h3 className="text-body-lg">{group.title}</h3>
                </div>
                <ul aria-label={`${group.title} skills`} className="mt-md flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Badge tone="tech">{skill}</Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
