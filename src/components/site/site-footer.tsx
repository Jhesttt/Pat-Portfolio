import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { socialLinks } from "@/content/links";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-4xl bg-surface-petal">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-lg px-md py-2xl md:flex-row md:items-center md:justify-between md:px-lg">
        <div className="max-w-[28rem]">
          <p className="font-display text-h3 font-semibold text-ink">Thanks for stopping by.</p>
          <p className="mt-1 text-ink-soft">
            Say hello through the contact form, or find me on LinkedIn and GitHub.
          </p>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Social links">
          {socialLinks.map(({ label, href }) => (
            <li key={label}>
              <ButtonLink
                href={href}
                variant="secondary"
                size="sm"
                icon={<ArrowUpRight size={18} strokeWidth={2} />}
              >
                {label}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto w-full max-w-6xl px-md pb-lg text-body-sm text-ink-soft md:px-lg">
        © {year} {profile.name}
      </p>
    </footer>
  );
}
