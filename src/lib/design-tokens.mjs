// Reads colour tokens from DESIGN.md and computes WCAG 2.x contrast ratios.
// Shared by `npm run contrast` and the dev-only /styleguide page, so both always agree with DESIGN.md.
import { readFileSync } from "node:fs";

/** Page and card surfaces that text can sit on. */
export const SURFACES = [
  "bg",
  "surface-white",
  "surface-blush",
  "surface-petal",
  "surface-mist",
  "surface-sky",
  "surface-lilac",
];

/** Text colours. Body text needs 4.5:1. */
export const TEXT_TOKENS = ["ink", "ink-soft", "accent-rose", "accent-blue", "danger", "success"];

/** Non-text UI colours (input outlines, the focus ring). These need 3:1. */
export const UI_TOKENS = ["border-strong", "accent-rose"];

/** Text on filled controls: [text token, background token]. */
export const CONTROL_PAIRS = [
  ["on-accent", "accent-rose"],
  ["on-accent", "accent-rose-strong"],
];

export const AA_TEXT = 4.5;
export const AA_UI = 3;

/**
 * Parse the `colors:` block from DESIGN.md front matter. Aliases such as `{colors.accent-rose}` resolve to the earlier token's hex.
 * @param {string} [file]
 * @returns {Record<string, string>} token name to lowercase hex
 */
export function readDesignColors(file = "DESIGN.md") {
  const text = readFileSync(/*turbopackIgnore: true*/ file, "utf8");
  const frontMatter = text.split(/^---\s*$/m)[1] ?? "";
  /** @type {Record<string, string>} */
  const colors = {};
  /** @type {[string, string][]} */
  const aliases = [];
  let inColors = false;
  for (const line of frontMatter.split(/\r?\n/)) {
    if (/^colors:\s*$/.test(line)) {
      inColors = true;
      continue;
    }
    if (!inColors) continue;
    if (/^\S/.test(line)) break;
    const match = line.match(/^\s+([\w-]+):\s*"(#[0-9a-fA-F]{6})"/);
    if (match) colors[match[1]] = match[2].toLowerCase();
    const alias = line.match(/^\s+([\w-]+):\s*"\{colors\.([\w-]+)\}"/);
    if (alias) aliases.push([alias[1], alias[2]]);
  }
  for (const [name, target] of aliases) {
    if (colors[target]) colors[name] = colors[target];
  }
  return colors;
}

/**
 * Colour tokens in the generated Tailwind theme, used to detect drift from DESIGN.md.
 * @param {string} [file]
 * @returns {Record<string, string>}
 */
export function readThemeColors(file = "src/styles/tokens.css") {
  const text = readFileSync(/*turbopackIgnore: true*/ file, "utf8");
  /** @type {Record<string, string>} */
  const colors = {};
  for (const match of text.matchAll(/--color-([\w-]+):\s*(#[0-9a-fA-F]{6})/g)) {
    colors[match[1]] = match[2].toLowerCase();
  }
  return colors;
}

/** @param {string} hex */
function relativeLuminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * @param {string} a hex colour
 * @param {string} b hex colour
 * @returns {number} contrast ratio, 1 to 21
 */
export function contrastRatio(a, b) {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Base tokens that have a `dark-` twin. Every colour in DESIGN.md except the `primary` alias and the twins themselves. */
export function baseColorNames(colors) {
  return Object.keys(colors).filter((name) => !name.startsWith("dark-"));
}

/**
 * Every pairing the design relies on, with its required minimum.
 * In dark mode each token name is looked up as its `dark-` twin, but rows keep the base names
 * so the styleguide can render both modes with the same code.
 * @param {Record<string, string>} colors
 * @param {"light" | "dark"} [mode]
 */
export function buildChecks(colors, mode = "light") {
  const rows = [];
  for (const fg of TEXT_TOKENS) {
    for (const bg of SURFACES) {
      rows.push(row(colors, mode, fg, bg, AA_TEXT, "text"));
    }
  }
  for (const fg of UI_TOKENS) {
    for (const bg of SURFACES) {
      rows.push(row(colors, mode, fg, bg, AA_UI, "ui"));
    }
  }
  for (const [fg, bg] of CONTROL_PAIRS) {
    rows.push(row(colors, mode, fg, bg, AA_TEXT, "control"));
  }
  return rows;
}

/**
 * @param {Record<string, string>} colors
 * @param {"light" | "dark"} mode
 * @param {string} fg
 * @param {string} bg
 * @param {number} min
 * @param {"text" | "ui" | "control"} kind
 */
function row(colors, mode, fg, bg, min, kind) {
  const key = (name) => (mode === "dark" ? `dark-${name}` : name);
  const ratio = contrastRatio(colors[key(fg)], colors[key(bg)]);
  return { fg, bg, ratio, min, kind, mode, pass: ratio >= min };
}
