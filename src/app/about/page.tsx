import type { Metadata } from "next";
import { ArrowRight, Award } from "lucide-react";
import { Timeline } from "@/components/about/timeline";
import { ClosingCta } from "@/components/closing-cta";
import { CvButton } from "@/components/cv-button";
import { HobbiesSection } from "@/components/home/hobbies-section";
import { BlobPair } from "@/components/ui/blob";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { bio, certifications, quickFacts, timeline } from "@/content/about";
import { revealDelay } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Patricia Arevalo is a Computer Engineering graduate and junior web developer. Her timeline, certifications and life off the clock.",
};

// The brief shows the About timeline newest first. The content file keeps it oldest first for the Home journey.
const newestFirst = [...timeline].reverse();

export default function AboutPage() {
  return (
    <main id="main" className="flex-1 overflow-x-clip">
      <header className="mx-auto grid w-full max-w-6xl items-start gap-2xl px-md pb-xl pt-2xl md:grid-cols-[1.4fr_1fr] md:px-lg md:pt-3xl">
        <div className="flex flex-col items-start gap-md motion-safe:animate-rise">
          <h1 className="font-display text-h1">About me</h1>
          {bio.map((paragraph) => (
            <p key={paragraph} className="max-w-[40rem] text-pretty text-body-lg">
              {paragraph}
            </p>
          ))}
          <div className="mt-2 flex flex-wrap gap-md">
            <ButtonLink href="/#contact" icon={<ArrowRight size={20} strokeWidth={2} />}>
              Say hello
            </ButtonLink>
            <CvButton />
          </div>
        </div>

        <div className="relative isolate motion-safe:animate-rise md:mt-xl">
          <BlobPair
            big="blush"
            small="sky"
            className="-right-8 -top-10 h-40 w-56"
            smallClassName="-top-6 left-1/4 size-14"
          />
          <Card as="aside" aria-labelledby="facts-title">
            <h2 id="facts-title" className="text-h3">
              At a glance
            </h2>
            <dl className="mt-md flex flex-col gap-md">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-0.5">
                  <dt className="text-body-sm font-semibold text-ink-soft">{fact.label}</dt>
                  <dd className="font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </header>

      {/* From lg the certifications sit beside the timeline, so the timeline doesn't leave half the page empty. */}
      <div className="mx-auto grid w-full max-w-6xl gap-3xl px-md pt-xl md:px-lg lg:grid-cols-[1.4fr_1fr] lg:gap-2xl">
      <section aria-labelledby="timeline-title">
        <SectionHeading id="timeline-title" intro="Newest first, from my first job back to university.">
          My journey
        </SectionHeading>
        <Timeline milestones={newestFirst} />
      </section>

      <section aria-labelledby="certs-title">
        <SectionHeading id="certs-title">
          Certifications
        </SectionHeading>
        <ul className="grid gap-md sm:grid-cols-2 lg:grid-cols-1">
          {certifications.map((cert, i) => (
            <li key={cert.title} data-reveal style={revealDelay(i)}>
              <Card className="flex h-full items-start gap-md">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-petal text-accent-rose"
                >
                  <Award size={24} strokeWidth={2} />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-body-lg">{cert.title}</h3>
                  <p className="text-ink-soft">
                    {cert.issuer} <span aria-hidden="true">·</span> <span className="tabular-nums">{cert.date}</span>
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>
      </div>

      <HobbiesSection />

      <ClosingCta secondary="cv" />
    </main>
  );
}
