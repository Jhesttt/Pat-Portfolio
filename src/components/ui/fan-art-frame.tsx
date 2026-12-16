import Image from "next/image";

type FanArtFrameProps = {
  /** Path under /public. Leave out to show the placeholder until the artwork is chosen. */
  src?: string;
  /** Describe the picture for someone who can't see it. Required when `src` is set. */
  alt?: string;
  width?: number;
  height?: number;
  /** Artist credit. Always shown next to the image. */
  artist: string;
  /** Link to the artist's post or profile. */
  sourceUrl?: string;
  className?: string;
};

/**
 * Layout for the About page's hobbies art: a rounded frame with the image and a visible credit.
 * UNUSED for now: the fan art section is left out (decision 2026-12-17). Kept for if Patricia wants it later.
 */
export function FanArtFrame({
  src,
  alt = "",
  width = 960,
  height = 640,
  artist,
  sourceUrl,
  className = "",
}: FanArtFrameProps) {
  return (
    <figure className={`flex flex-col gap-3 ${className}`}>
      <div className="overflow-hidden rounded-xl bg-surface-mist p-2 shadow-soft">
        {src ? (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(min-width: 1024px) 28rem, 100vw"
            className="h-auto w-full rounded-lg"
          />
        ) : (
          <div
            role="img"
            aria-label="Placeholder for fan art, to be added"
            className="flex aspect-[3/2] items-center justify-center rounded-lg border-2 border-dashed border-border-strong bg-surface-white p-lg text-center text-body-sm font-semibold text-ink-soft"
          >
            TODO: fan art goes here
          </div>
        )}
      </div>
      <figcaption className="text-body-sm text-ink-soft">
        Fan art by{" "}
        {sourceUrl ? (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent-rose underline underline-offset-2 hover:text-accent-rose-strong"
          >
            {artist}
          </a>
        ) : (
          <span className="font-semibold text-ink">{artist}</span>
        )}
        . All rights belong to the artist.
      </figcaption>
    </figure>
  );
}
