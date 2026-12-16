import { ArrowRight, Download, UserRound } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Blob } from "@/components/ui/blob";
import { Button, ButtonLink } from "@/components/ui/button";
import { cv } from "@/content/links";
import { profile } from "@/content/profile";

export function Hero() {
  const { portrait } = profile;
  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-2xl px-md py-2xl md:grid-cols-[1.2fr_1fr] md:px-lg md:py-3xl">
        <div className="flex flex-col items-start gap-md motion-safe:animate-rise">
          <Badge tone="status">{profile.availability}</Badge>
          <h1 id="hero-title" className="font-display text-display">
            {profile.name}
          </h1>
          <p className="font-display text-h3 font-semibold text-accent-blue">{profile.title}</p>
          <p className="max-w-[36rem] text-body-lg">{profile.intro}</p>
          <div className="mt-2 flex flex-wrap gap-md">
            <ButtonLink href="/projects" icon={<ArrowRight size={20} strokeWidth={2} />}>
              View projects
            </ButtonLink>
            {cv.href ? (
              <ButtonLink
                href={cv.href}
                variant="secondary"
                icon={<Download size={20} strokeWidth={2} />}
                download={cv.fileName}
              >
                Download CV
              </ButtonLink>
            ) : (
              // TODO: the new CV is not ready. See src/content/links.ts.
              <Button variant="secondary" disabled icon={<Download size={20} strokeWidth={2} />}>
                CV coming soon
              </Button>
            )}
          </div>
        </div>

        <div className="relative isolate mx-auto w-full max-w-[15rem] sm:max-w-[20rem] md:max-w-[24rem]">
          {/* Blobs peek out from behind the portrait. They stay inside the content width so nothing is cut off. */}
          <Blob tone="blush" className="absolute -bottom-4 -left-4 -z-10 size-3/5" />
          <Blob tone="sky" className="absolute -right-4 -top-4 -z-10 size-1/2" />
          {portrait ? (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              priority
              sizes="(min-width: 768px) 384px, 320px"
              className="aspect-square w-full rounded-[40%_60%_55%_45%/50%_45%_55%_50%] object-cover shadow-soft"
            />
          ) : (
            <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-surface-petal text-center shadow-soft">
              <UserRound aria-hidden="true" size={72} strokeWidth={1.5} className="text-ink-soft" />
              <p className="text-body-sm font-semibold text-ink-soft">Portrait coming soon</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
