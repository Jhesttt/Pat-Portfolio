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
   * From Patricia's graduation pictorial (the seated, angled shot, chosen 2026-12-19). Cropped chest-up to a
   * square, 960px for the 384px frame at 2.5x. She angles toward the hero text on the left.
   */
  portrait: {
    src: "/patricia-arevalo-portrait.webp",
    alt: "Patricia Arevalo smiling, in a cream Filipiniana top with a pearl necklace and a flower brooch.",
    width: 960,
    height: 960,
  } as { src: string; alt: string; width: number; height: number } | null,
} as const;
