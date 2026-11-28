// `npm run contrast`: verifies every colour pairing in DESIGN.md meets WCAG AA,
// and that the generated Tailwind theme has not drifted from DESIGN.md.
import { buildChecks, readDesignColors, readThemeColors } from "../src/lib/design-tokens.mjs";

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

const checks = buildChecks(design);
let lowest = Infinity;
for (const c of checks) {
  lowest = Math.min(lowest, c.ratio);
  if (!c.pass) {
    problems.push(`FAIL ${c.kind}: ${c.fg} on ${c.bg} is ${c.ratio.toFixed(2)}:1 (needs ${c.min}:1).`);
  }
}

const passed = checks.filter((c) => c.pass).length;
console.log(`Contrast: ${passed}/${checks.length} pairings pass (lowest ${lowest.toFixed(2)}:1).`);
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Tokens in tokens.css match DESIGN.md.");
