import { milestoneIcons } from "@/components/milestone-icons";
import { Badge } from "@/components/ui/badge";
import type { Milestone } from "@/content/about";
import { revealDelay } from "@/lib/reveal";

/**
 * The full timeline for the About page: vertical at every width, so each milestone has room for its note.
 * As it scrolls into view each milestone fades in, then the line draws down to the next one.
 */
export function Timeline({ milestones }: { milestones: Milestone[] }) {
  return (
    <div data-reveal="group" className="max-w-[44rem]">
      <ol className="flex flex-col gap-xl">
        {milestones.map((milestone, i) => {
          const Icon = milestoneIcons[milestone.kind];
          const delay = revealDelay(i, 180, 150);
          return (
            <li key={milestone.title} className="relative">
              {/* One segment per gap, from this dot to the next, so the line ends at the last dot. */}
              {i < milestones.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="reveal-line-y reveal-line-step absolute -bottom-xl left-[21px] top-11 w-0.5 rounded-full bg-accent-rose/40"
                  style={delay}
                />
              ) : null}
              <div className="reveal-child flex gap-md" style={delay}>
                <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-petal text-ink">
                  {milestone.current ? (
                    <span aria-hidden="true" className="now-ping absolute inset-0 rounded-full bg-accent-rose" />
                  ) : null}
                  <Icon aria-hidden="true" size={20} strokeWidth={2} className="relative" />
                </span>
                <div className="flex flex-col gap-1 pt-1">
                  <p className="flex flex-wrap items-center gap-2 text-body-sm font-semibold text-ink-soft tabular-nums">
                    {milestone.period}
                    {milestone.current ? <Badge tone="status">Now</Badge> : null}
                  </p>
                  <h3 className="text-body-lg">{milestone.title}</h3>
                  <p className="text-ink-soft">{milestone.org}</p>
                  {milestone.note ? <p className="mt-1 text-body-sm text-ink-soft">{milestone.note}</p> : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
