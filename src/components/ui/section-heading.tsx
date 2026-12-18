import type { ReactNode } from "react";

/** An h2 with an optional one-line intro. The id links the heading to its section through aria-labelledby. */
export function SectionHeading({
  id,
  children,
  intro,
}: {
  id: string;
  children: ReactNode;
  intro?: string;
}) {
  return (
    <div className="mb-xl flex max-w-[42rem] flex-col gap-2">
      <h2 id={id}>{children}</h2>
      {intro ? <p className="text-pretty text-body-lg text-ink-soft">{intro}</p> : null}
    </div>
  );
}
