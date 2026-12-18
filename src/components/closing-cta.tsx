import { ArrowRight } from "lucide-react";
import { CvButton } from "@/components/cv-button";
import { Blob } from "@/components/ui/blob";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { socialLinks } from "@/content/links";
import { revealDelay } from "@/lib/reveal";

const linkedIn = socialLinks.find((link) => link.label === "LinkedIn");

/**
 * The lilac card that ends a page, pointing to the contact form. `secondary` picks the second button:
 * LinkedIn on Projects, the CV on About.
 */
export function ClosingCta({ secondary = "linkedin" }: { secondary?: "linkedin" | "cv" }) {
  return (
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
            <p className="text-ink-soft">
              {secondary === "cv"
                ? "I'm open to junior web developer roles. Send a message or grab my CV."
                : "I'm open to junior web developer roles. Send a message or find me on LinkedIn."}
            </p>
          </div>
          <div className="flex flex-wrap gap-md">
            <ButtonLink href="/#contact" icon={<ArrowRight size={20} strokeWidth={2} />}>
              Say hello
            </ButtonLink>
            {secondary === "cv" ? (
              <CvButton />
            ) : linkedIn ? (
              <ButtonLink href={linkedIn.href} variant="secondary">
                LinkedIn
              </ButtonLink>
            ) : null}
          </div>
        </Card>
      </div>
    </section>
  );
}
