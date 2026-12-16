import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Styleguide (dev only)",
  robots: { index: false, follow: false },
};

/** Dev-only: production builds return a 404 for everything under /styleguide. */
export default function StyleguideLayout({ children }: LayoutProps<"/styleguide">) {
  if (process.env.NODE_ENV === "production") notFound();
  return <div className="flex flex-1 flex-col">{children}</div>;
}
