export type SkillGroup = {
  title: string;
  skills: string[];
};

/**
 * Skills list from the user (2026-12-17): HTML, CSS, JavaScript, WordPress, GitHub, plus Git, Figma, MySQL, PHP,
 * Firebase, Materialize CSS and AI tools. React is added because it is the front end of the URSAC thesis project.
 * Node.js and Express are left out on purpose: teammates handled them.
 * No proficiency levels, since a bar or percentage would be an invented number.
 * Added 2026-12-19 at Patricia's request: WooCommerce (used on HinabiPH) and Microsoft Power Apps.
 * Patricia confirmed (2026-12-19) she can talk about every skill here in an interview.
 * "CMS and page builders" replaces the "WordPress" group title (2026-12-19), with Elementor (HinabiPH) and
 * Kadence Blocks (TechBlog) added from her own projects. Power Apps is a low-code app platform, not a CMS.
 * 2026-12-19, to match the new CV: "Low-code" became "Beyond the web" and gained C++ (from her Arduino Uno
 * coursework projects) and VB.NET (coursework desktop apps). Kept to six groups so the 3-column grid stays full.
 */
export const skillGroups: SkillGroup[] = [
  { title: "Front end", skills: ["HTML", "CSS", "JavaScript", "React", "Materialize CSS"] },
  { title: "CMS and page builders", skills: ["WordPress", "WooCommerce", "Elementor", "Kadence Blocks"] },
  { title: "Back end and data", skills: ["PHP", "MySQL", "Firebase"] },
  { title: "Tools", skills: ["Git", "GitHub", "Figma"] },
  { title: "Beyond the web", skills: ["C++ (Arduino)", "VB.NET", "Microsoft Power Apps"] },
  { title: "AI tools", skills: ["ChatGPT", "Claude"] },
];
