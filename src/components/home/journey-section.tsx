import { ArrowRight, Award, Briefcase, GraduationCap, Wrench, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { timeline, type MilestoneKind } from "@/content/about";
import { revealDelay } from "@/lib/reveal";

const icons: Record<MilestoneKind, LucideIcon> = {
  education: GraduationCap,
  training: Wrench,
  certification: Award,
  work: Briefcase,
};

/**
 * A short timeline. When it scrolls into view the line draws across (down, on phones) and the milestones
 * fade up one after another, following the line. The current milestone's dot pings a few times.
 */
export function JourneySection() {
  return (
    <section
      aria-labelledby="journey-title"
      className="mx-auto mt-3xl w-full max-w-6xl px-md md:mt-4xl md:px-lg"
    >
      <SectionHeading id="journey-title" intro="From Computer Engineering at URS to my first job.">
        My journey so far
      </SectionHeading>

      <div data-reveal="group" className="relative">
        {/* The line runs through the centre of the dots: down on phones, across from 768px. */}
        <span
          aria-hidden="true"
          className="reveal-line-y absolute bottom-6 left-[21px] top-6 w-0.5 rounded-full bg-accent-rose/40 md:hidden"
        />
        <span
          aria-hidden="true"
          className="reveal-line-x absolute left-6 right-6 top-[21px] hidden h-0.5 rounded-full bg-accent-rose/40 md:block"
        />

        <ol className="relative grid gap-xl md:grid-cols-4 md:gap-lg">
          {timeline.map((milestone, i) => {
            const Icon = icons[milestone.kind];
            return (
              <li
                key={milestone.title}
                className="reveal-child flex gap-md md:flex-col"
                style={revealDelay(i, 220, 150)}
              >
                <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-petal text-ink ring-4 ring-bg">
                  {milestone.current ? (
                    <span aria-hidden="true" className="now-ping absolute inset-0 rounded-full bg-accent-rose" />
                  ) : null}
                  <Icon aria-hidden="true" size={20} strokeWidth={2} className="relative" />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="flex flex-wrap items-center gap-2 text-body-sm font-semibold text-ink-soft tabular-nums">
                    {milestone.period}
                    {milestone.current ? <Badge tone="status">Now</Badge> : null}
                  </p>
                  <h3 className="text-body-lg">{milestone.title}</h3>
                  <p className="text-ink-soft">{milestone.org}</p>
                  {milestone.note ? <p className="mt-1 text-body-sm text-ink-soft">{milestone.note}</p> : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-xl">
        <ButtonLink href="/about" variant="secondary" icon={<ArrowRight size={20} strokeWidth={2} />}>
          More about me
        </ButtonLink>
      </div>
    </section>
  );
}
