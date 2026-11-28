import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { baloo, dmSans, lexend, quicksand } from "./fonts";

export const metadata: Metadata = {
  title: "Styleguide (dev only)",
  robots: { index: false, follow: false },
};

/** Dev-only: production builds return a 404 for everything under /styleguide. */
export default function StyleguideLayout({ children }: LayoutProps<"/styleguide">) {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div
      className={`${baloo.variable} ${dmSans.variable} ${quicksand.variable} ${lexend.variable} flex flex-1 flex-col`}
    >
      {children}
    </div>
  );
}
