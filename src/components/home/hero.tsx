import { ArrowRight, UserRound } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Blob } from "@/components/ui/blob";
import { CvButton } from "@/components/cv-button";
import { ButtonLink } from "@/components/ui/button";
import { profile } from "@/content/profile";

// Where each sticker sits around the portrait, with a slight tilt and a staggered float.
// Checked with the real portrait (2026-12-19) from 360 to 1440px: no sticker covers her face. From 768 to 1023px the
// portrait column meets the page margin, so the right sticker pulls back in to stay on screen.
const stickerPlacement = [
  "-right-3 top-[38%] rotate-[6deg] motion-safe:[animation-delay:200ms] sm:-right-8 md:-right-3 lg:-right-8",
  "-left-3 bottom-[18%] rotate-[-5deg] motion-safe:[animation-delay:700ms] sm:-left-8",
  "right-[12%] -bottom-3 rotate-[3deg] motion-safe:[animation-delay:1100ms]",
];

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
            <CvButton />
          </div>
        </div>

        <div className="relative isolate mx-auto w-full max-w-[15rem] sm:max-w-[20rem] md:max-w-[24rem]">
          {/* Blobs peek out from behind the portrait and stay inside the content width, so nothing is cut off. */}
          <Blob tone="blush" className="absolute -bottom-4 -left-4 -z-10 size-3/5 motion-safe:animate-drift" />
          <Blob
            tone="sky"
            className="absolute -right-4 -top-4 -z-10 size-1/2 motion-safe:animate-drift motion-safe:[animation-delay:-6s]"
          />
          {portrait ? (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              priority
              quality={90}
              sizes="(min-width: 768px) 384px, 320px"
              className="aspect-square w-full rounded-[40%_60%_55%_45%/50%_45%_55%_50%] object-cover shadow-soft"
            />
          ) : (
            <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-surface-petal text-center shadow-soft">
              <UserRound aria-hidden="true" size={72} strokeWidth={1.5} className="text-ink-soft" />
              <p className="text-body-sm font-semibold text-ink-soft">Portrait coming soon</p>
            </div>
          )}

          {/* Greeting bubble, carried over from v1's "Hello, I'm Pat!". Decorative: the h1 already names her. On hover
              (mouse only) it straightens and grows like the stickers, and the hand waves again. The hover wave sits on an
              inner span so the intro wave on the outer span does not replay when the pointer leaves. */}
          <p
            aria-hidden="true"
            className="group absolute -left-4 top-2 flex rotate-[-4deg] items-center gap-1.5 rounded-lg rounded-bl-sm bg-surface-white px-3 py-2 font-display text-body-md font-semibold text-ink shadow-soft sm:-left-10 sm:top-4 sm:text-body-lg motion-safe:transition-[rotate,scale] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:rotate-0 motion-safe:hover:scale-110"
          >
            {profile.greeting}
            <span className="inline-block origin-[70%_80%] motion-safe:animate-wave">
              <span className="inline-block origin-[70%_80%] motion-safe:group-hover:animate-wiggle">👋</span>
            </span>
          </p>

          {/* Skill stickers. Decorative: the Skills section lists the same tools as text. On hover (mouse only) a
              sticker straightens and grows a little; it is not a link, so the cursor stays the plain arrow. */}
          {stickerPlacement.map((place, i) => {
            const label = profile.heroStickers[i];
            if (!label) return null;
            return (
              <span
                key={label}
                aria-hidden="true"
                className={`absolute rounded-full bg-surface-white px-3 py-1.5 text-body-sm font-bold text-accent-blue shadow-soft motion-safe:animate-float motion-safe:transition-[rotate,scale] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:rotate-0 motion-safe:hover:scale-110 ${place}`}
              >
                {label}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
