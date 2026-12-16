// `npm run contrast`: verifies every colour pairing in DESIGN.md meets WCAG AA,
// and that the generated Tailwind theme has not drifted from DESIGN.md.
import { readFileSync } from "node:fs";
import { baseColorNames, buildChecks, readDesignColors, readThemeColors } from "../src/lib/design-tokens.mjs";

const design = readDesignColors("DESIGN.md");
const theme = readThemeColors("src/styles/tokens.css");
const problems = [];

for (const [name, hex] of Object.entries(design)) {
  if (theme[name] !== hex) {
    problems.push(`Drift: --color-${name} is ${theme[name] ?? "missing"} in tokens.css but ${hex} in DESIGN.md. Run \`npm run design:tokens\`.`);
  }
}
for (const name of Object.keys(theme)) {
  if (!(name in design)) problems.push(`Drift: --color-${name} exists in tokens.css but not in DESIGN.md.`);
}

// Every base colour needs a dark twin, and globals.css must map one to the other.
const globals = readFileSync("src/app/globals.css", "utf8");
for (const name of baseColorNames(design)) {
  if (name === "primary") continue;
  if (!(`dark-${name}` in design)) {
    problems.push(`Dark mode: ${name} has no dark-${name} twin in DESIGN.md.`);
  }
  if (!new RegExp(`--color-${name}:\\s*var\\(--color-dark-${name}\\)`).test(globals)) {
    problems.push(`Dark mode: globals.css does not map --color-${name} to --color-dark-${name}.`);
  }
}
for (const name of Object.keys(design)) {
  if (name.startsWith("dark-") && !(name.slice(5) in design)) {
    problems.push(`Dark mode: ${name} has no light base colour.`);
  }
}

const checks = [...buildChecks(design, "light"), ...buildChecks(design, "dark")];
let lowest = Infinity;
for (const c of checks) {
  lowest = Math.min(lowest, c.ratio);
  if (!c.pass) {
    problems.push(`FAIL ${c.mode} ${c.kind}: ${c.fg} on ${c.bg} is ${c.ratio.toFixed(2)}:1 (needs ${c.min}:1).`);
  }
}

const passed = checks.filter((c) => c.pass).length;
console.log(`Contrast: ${passed}/${checks.length} pairings pass (lowest ${lowest.toFixed(2)}:1).`);
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Tokens in tokens.css match DESIGN.md.");
