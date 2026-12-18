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
 * TODO: Patricia confirms she can talk about each skill in an interview.
 */
export const skillGroups: SkillGroup[] = [
  { title: "Front end", skills: ["HTML", "CSS", "JavaScript", "React", "Materialize CSS"] },
  { title: "WordPress", skills: ["WordPress", "WooCommerce"] },
  { title: "Back end and data", skills: ["PHP", "MySQL", "Firebase"] },
  { title: "Tools", skills: ["Git", "GitHub", "Figma"] },
  { title: "Low-code", skills: ["Microsoft Power Apps"] },
  { title: "AI tools", skills: ["ChatGPT", "Claude"] },
];
