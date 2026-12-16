import { Blob } from "@/components/ui/blob";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="relative isolate flex flex-1 items-center overflow-hidden">
      <Blob tone="blush" className="absolute left-md top-10 -z-10 h-56 w-72 opacity-60 md:left-lg" />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-md px-md py-3xl md:px-lg">
        <p className="font-display text-h3 font-semibold text-accent-blue">404</p>
        <h1 className="font-display text-h1">Oops, this page wandered off.</h1>
        <p className="max-w-prose text-body-lg text-ink-soft">
          It may not be built yet, or the link may be old. Let&rsquo;s get you back to somewhere that exists.
        </p>
        <ButtonLink href="/" className="mt-2">
          Back to home
        </ButtonLink>
      </div>
    </main>
  );
}
