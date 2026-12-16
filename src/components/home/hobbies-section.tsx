import { BookOpen, Film, Gamepad2, Palette, type LucideIcon } from "lucide-react";
import { Card, type CardTone } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { hobbies, type Hobby } from "@/content/about";
import { revealDelay } from "@/lib/reveal";

const icons: Record<Hobby["icon"], LucideIcon> = {
  book: BookOpen,
  gamepad: Gamepad2,
  palette: Palette,
  film: Film,
};

const tones: CardTone[] = ["petal", "mist", "white", "petal"];

// The icon circle needs a different fill from its tile, or it disappears: petal on white tiles, white on the rest.
const iconFill: Record<CardTone, string> = {
  white: "bg-surface-petal",
  petal: "bg-surface-white",
  mist: "bg-surface-white",
};

// Tiles lean alternate ways on hover, like stickers on a desk.
const tilt = ["motion-safe:hover:rotate-[-1.5deg]", "motion-safe:hover:rotate-[1.5deg]"];

/** Personality, kept short: four tiles that lift and tilt on hover while the icon wiggles. */
export function HobbiesSection() {
  return (
    <section
      aria-labelledby="hobbies-title"
      className="mx-auto mt-3xl w-full max-w-6xl px-md md:mt-4xl md:px-lg"
    >
      <SectionHeading id="hobbies-title" intro="What I'm up to when I'm not building websites.">
        Off the clock
      </SectionHeading>
      <ul className="grid gap-md sm:grid-cols-2 lg:grid-cols-4">
        {hobbies.map((hobby, i) => {
          const Icon = icons[hobby.icon];
          const tone = tones[i % tones.length];
          return (
            <li key={hobby.title} data-reveal style={revealDelay(i)}>
              <Card
                tone={tone}
                className={`group h-full transition-[translate,rotate] duration-200 ease-out motion-safe:hover:-translate-y-1 ${tilt[i % 2]}`}
              >
                <span
                  aria-hidden="true"
                  className={`flex size-12 items-center justify-center rounded-full text-accent-rose ${iconFill[tone]}`}
                >
                  <Icon size={24} strokeWidth={2} className="motion-safe:group-hover:animate-wiggle" />
                </span>
                <h3 className="mt-md text-body-lg">{hobby.title}</h3>
                <p className="mt-1 text-body-sm text-ink-soft">{hobby.line}</p>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
