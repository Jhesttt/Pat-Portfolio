export const profile = {
  name: "Patricia Arevalo",
  title: "Web Developer",
  /** One line for the hero. Short on purpose. */
  intro:
    "I build clean, friendly websites with HTML, CSS, JavaScript and WordPress, and I'm looking for my first web developer role.",
  /** Hero speech bubble. v1's portrait said "Hello, I'm Pat!". */
  greeting: "Hello, I'm Pat!",
  /**
   * Three tools shown as stickers around the portrait. Must also appear in src/content/skills.ts.
   */
  heroStickers: ["HTML", "WordPress", "React"],
  /** Patricia confirmed this line (2026-12-19). */
  availability: "Open to junior web developer roles",
  /**
   * From Patricia's graduation pictorial (the hand-on-cheek shot, chosen 2026-12-19). Cropped chest-up to a
   * square at the crop's full 1240px (no downscale, WebP quality 92); Next serves it at quality 90.
   */
  portrait: {
    src: "/patricia-arevalo-hero.webp",
    alt: "Patricia Arevalo smiling with her hand at her cheek, in a cream Filipiniana top with a pearl necklace and a flower brooch.",
    width: 1240,
    height: 1240,
  } as { src: string; alt: string; width: number; height: number } | null,
} as const;
