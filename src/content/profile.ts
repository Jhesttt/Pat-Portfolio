export const profile = {
  name: "Patricia Arevalo",
  title: "Web Developer",
  /** One line for the hero. Short on purpose. */
  intro:
    "I build clean, friendly websites with HTML, CSS, JavaScript and WordPress, and I'm looking for my first web developer role.",
  /** TODO: confirm Patricia wants this availability line shown. */
  availability: "Open to junior web developer roles",
  /**
   * TODO: clean portrait. The v1 portraits (my-pic1.png, my-pic2.png) have a speech bubble, frame and crown baked in.
   * Until the original photo or a plain cut-out arrives, the hero shows a placeholder.
   */
  portrait: null as { src: string; alt: string; width: number; height: number } | null,
} as const;
