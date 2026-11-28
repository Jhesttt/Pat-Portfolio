import { Baloo_2, DM_Sans, Lexend, Quicksand } from "next/font/google";

// Candidate pairings B and C, loaded only for the dev-only styleguide route.
// Pairing A (Fredoka + Nunito Sans) is loaded site-wide in the root layout.
export const baloo = Baloo_2({ variable: "--font-baloo-2", subsets: ["latin"], display: "swap" });
export const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
export const quicksand = Quicksand({ variable: "--font-quicksand", subsets: ["latin"], display: "swap" });
export const lexend = Lexend({ variable: "--font-lexend", subsets: ["latin"], display: "swap" });
