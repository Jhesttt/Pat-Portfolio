import { ArrowRight, Check, Download, Send, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Blob } from "@/components/ui/blob";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, type CardTone } from "@/components/ui/card";
import { FanArtFrame } from "@/components/ui/fan-art-frame";
import { TextAreaField, TextField } from "@/components/ui/field";
import { SURFACES, buildChecks, readDesignColors } from "@/lib/design-tokens.mjs";

// Tailwind only generates classes it can see as whole strings, so every token gets a literal entry.
const bgClass: Record<string, string> = {
  bg: "bg-bg",
  "surface-white": "bg-surface-white",
  "surface-blush": "bg-surface-blush",
  "surface-petal": "bg-surface-petal",
  "surface-mist": "bg-surface-mist",
  "surface-sky": "bg-surface-sky",
  ink: "bg-ink",
  "ink-soft": "bg-ink-soft",
  "accent-rose": "bg-accent-rose",
  "accent-rose-strong": "bg-accent-rose-strong",
  "accent-blue": "bg-accent-blue",
  "border-strong": "bg-border-strong",
  "on-accent": "bg-on-accent",
  danger: "bg-danger",
  success: "bg-success",
};

const textClass: Record<string, string> = {
  ink: "text-ink",
  "ink-soft": "text-ink-soft",
  "accent-rose": "text-accent-rose",
  "accent-blue": "text-accent-blue",
  "border-strong": "text-border-strong",
  danger: "text-danger",
  success: "text-success",
  "on-accent": "text-on-accent",
};

const swatchGroups: { title: string; note: string; tokens: string[] }[] = [
  { title: "Page and surfaces", note: "Backgrounds only. Never text, icons or a lone border.", tokens: ["bg", "surface-white", "surface-blush", "surface-petal", "surface-mist", "surface-sky"] },
  { title: "Text and accents", note: "Ink for text, rose and blue for actions and links.", tokens: ["ink", "ink-soft", "accent-rose", "accent-rose-strong", "accent-blue", "border-strong", "on-accent"] },
  { title: "Feedback", note: "Always with an icon and words.", tokens: ["danger", "success"] },
];

const cardTones: CardTone[] = ["white", "blush", "petal", "mist", "sky"];

const pairings = [
  {
    key: "A",
    name: "Fredoka + Nunito Sans",
    recommended: true,
    why: "Fredoka is already Patricia's v1 look. Nunito Sans stays easy to read at small sizes.",
    display: "font-display",
    body: "font-body",
    displayStyle: undefined,
    bodyStyle: undefined,
  },
  {
    key: "B",
    name: "Baloo 2 + DM Sans",
    recommended: false,
    why: "Chunkier and bouncier headings, with a crisper, more modern body.",
    display: "",
    body: "",
    displayStyle: { fontFamily: "var(--font-baloo-2), system-ui, sans-serif" },
    bodyStyle: { fontFamily: "var(--font-dm-sans), system-ui, sans-serif" },
  },
  {
    key: "C",
    name: "Quicksand + Lexend",
    recommended: false,
    why: "The softest headings, with a body face designed to be easy on the eyes.",
    display: "",
    body: "",
    displayStyle: { fontFamily: "var(--font-quicksand), system-ui, sans-serif" },
    bodyStyle: { fontFamily: "var(--font-lexend), system-ui, sans-serif" },
  },
] as const;

function SectionHeading({ id, children, note }: { id: string; children: string; note?: string }) {
  return (
    <div className="mb-lg flex flex-col gap-2">
      <h2 id={id}>{children}</h2>
      {note ? <p className="max-w-prose text-ink-soft">{note}</p> : null}
    </div>
  );
}

export default function StyleguidePage() {
  const colors = readDesignColors("DESIGN.md");
  const checks = buildChecks(colors);
  const textRows = ["ink", "ink-soft", "accent-rose", "accent-blue", "danger", "success", "border-strong"];

  return (
    <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-md py-2xl md:px-lg md:py-3xl">
      <header className="relative mb-3xl">
        <Blob tone="blush" className="absolute -left-10 -top-8 -z-10 h-40 w-56 opacity-70" />
        <Blob tone="mist" className="absolute -top-4 right-0 -z-10 h-28 w-40 opacity-80" />
        <Badge tone="status">Dev only</Badge>
        <h1 className="mt-md font-display text-display">Styleguide</h1>
        <p className="mt-md max-w-prose text-body-lg text-ink-soft">
          Every token and component from <code className="rounded-sm bg-surface-petal px-1.5 py-0.5 text-body-sm">DESIGN.md</code>.
          This page returns a 404 in production.
        </p>
        <nav aria-label="Styleguide sections" className="mt-lg">
          <ul className="flex flex-wrap gap-2">
            {[
              ["colors", "Colors"],
              ["contrast", "Contrast"],
              ["type", "Type"],
              ["buttons", "Buttons"],
              ["cards", "Cards"],
              ["badges", "Badges"],
              ["inputs", "Inputs"],
              ["fan-art", "Fan art"],
              ["shapes", "Shapes and motion"],
            ].map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-11 items-center rounded-full bg-surface-white px-4 text-body-sm font-semibold text-accent-rose shadow-soft hover:bg-surface-petal"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="flex flex-col gap-4xl">
        <section aria-labelledby="colors">
          <SectionHeading id="colors" note="The four pastels are the client's colors. Everything else was computed to pass WCAG AA.">
            Colors
          </SectionHeading>
          <div className="flex flex-col gap-xl">
            {swatchGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-body-lg">{group.title}</h3>
                <p className="mb-md text-body-sm text-ink-soft">{group.note}</p>
                <ul className="grid grid-cols-2 gap-md sm:grid-cols-3 lg:grid-cols-4">
                  {group.tokens.map((token) => (
                    <li key={token} className="flex flex-col gap-2">
                      <div className={`h-16 rounded-md shadow-soft ${bgClass[token]}`} />
                      <p className="text-body-sm">
                        <span className="font-bold">{token}</span>
                        <br />
                        <span className="text-ink-soft">{colors[token]?.toUpperCase()}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="contrast">
          <SectionHeading
            id="contrast"
            note="Computed live from DESIGN.md. Text needs 4.5:1. Border-strong is a UI boundary, so it needs 3:1. Run npm run contrast to check in the terminal."
          >
            Contrast
          </SectionHeading>
          {/* `relative` keeps the table's sr-only spans inside this scroll box, so they can't widen the page. */}
          <div className="relative overflow-x-auto rounded-lg shadow-soft">
            <table className="w-full min-w-[44rem] border-collapse bg-surface-white text-body-sm">
              <caption className="sr-only">Contrast ratio of each text color on each surface</caption>
              <thead>
                <tr>
                  <th scope="col" className="p-3 text-left">Color</th>
                  {SURFACES.map((s) => (
                    <th key={s} scope="col" className="p-3 text-left font-semibold">{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {textRows.map((fg) => (
                  <tr key={fg}>
                    <th scope="row" className="p-3 text-left font-semibold">
                      {fg}
                      {fg === "border-strong" ? <span className="block font-normal text-ink-soft">UI, 3:1</span> : null}
                    </th>
                    {SURFACES.map((bg) => {
                      const c = checks.find((x) => x.fg === fg && x.bg === bg);
                      if (!c) return <td key={bg} />;
                      const isBoundary = fg === "border-strong";
                      return (
                        <td key={bg} className={`p-3 ${bgClass[bg]} ${isBoundary ? "text-ink" : textClass[fg]}`}>
                          <span className="flex items-center gap-1.5 font-bold">
                            {c.pass ? <Check aria-hidden="true" size={16} /> : <X aria-hidden="true" size={16} />}
                            {c.ratio.toFixed(2)}
                            <span className="sr-only">{c.pass ? "passes" : "fails"}</span>
                            {isBoundary ? (
                              <span aria-hidden="true" className="ml-auto h-4 w-6 rounded-sm border-2 border-border-strong" />
                            ) : null}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {checks
                  .filter((c) => c.kind === "control")
                  .map((c) => (
                    <tr key={`${c.fg}-${c.bg}`}>
                      <th scope="row" className="p-3 text-left font-semibold">
                        {c.fg} on {c.bg}
                      </th>
                      <td colSpan={SURFACES.length} className={`p-3 ${bgClass[c.bg]} ${textClass[c.fg]}`}>
                        <span className="flex items-center gap-1.5 font-bold">
                          {c.pass ? <Check aria-hidden="true" size={16} /> : <X aria-hidden="true" size={16} />}
                          {c.ratio.toFixed(2)}
                          <span className="sr-only">{c.pass ? "passes" : "fails"}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="type">
          <SectionHeading
            id="type"
            note="Pairing A is built into the site. Swap by changing two lines in layout.tsx and DESIGN.md. Headings step down below 640px."
          >
            Type
          </SectionHeading>
          <div className="mb-xl grid gap-lg lg:grid-cols-3">
            {pairings.map((p) => (
              <Card key={p.key} tone={p.recommended ? "petal" : "white"} as="article" aria-label={`Pairing ${p.key}`}>
                <div className="mb-md flex items-center gap-2">
                  <Badge tone={p.recommended ? "status" : "mist"}>Pairing {p.key}</Badge>
                  {p.recommended ? <Badge tone="tech">Recommended</Badge> : null}
                </div>
                <p className="text-body-sm font-bold" style={p.bodyStyle}>{p.name}</p>
                <h3 className={`mt-sm text-h2 font-semibold leading-tight ${p.display}`} style={p.displayStyle}>
                  Hi, I’m Patricia
                </h3>
                <p className={`mt-sm text-body-md ${p.body}`} style={p.bodyStyle}>
                  I’m a junior web developer who likes clean, friendly websites. Quick brown foxes jump over lazy
                  dogs 0123456789.
                </p>
                <p className="mt-md text-body-sm text-ink-soft" style={p.bodyStyle}>{p.why}</p>
              </Card>
            ))}
          </div>

          <div className="flex flex-col gap-lg rounded-lg bg-surface-white p-lg shadow-soft">
            <p className="font-display text-display font-semibold tracking-display">Display 3.5rem</p>
            <p className="font-display text-h1 font-semibold tracking-h1">Heading 1, 3rem</p>
            <p className="font-display text-h2 font-semibold">Heading 2, 2rem</p>
            <p className="font-display text-h3 font-semibold">Heading 3, 1.5rem</p>
            <p className="text-body-lg">Body large, 1.125rem. Used for the hero intro and lead paragraphs.</p>
            <p className="text-body-md">Body medium, 1rem with a 1.6 line height. The default for all reading text.</p>
            <p className="text-body-sm text-ink-soft">Body small, 0.875rem. Captions and badges only.</p>
            <p className="font-label text-label font-bold">Label, 1rem bold. Buttons and form labels.</p>
          </div>
        </section>

        <section aria-labelledby="buttons">
          <SectionHeading id="buttons" note="Pills, 48px tall (44px small). Press feedback is a 0.96 scale. Tab to see the focus ring.">
            Buttons
          </SectionHeading>
          <div className="flex flex-col gap-lg rounded-lg bg-surface-white p-lg shadow-soft">
            <div className="flex flex-wrap items-center gap-md">
              <Button>View projects</Button>
              <Button variant="secondary">Send a message</Button>
              <Button variant="ghost">About me</Button>
            </div>
            <div className="flex flex-wrap items-center gap-md">
              <Button icon={<ArrowRight size={20} strokeWidth={2} />}>With icon</Button>
              <ButtonLink href="/" variant="secondary" icon={<Download size={20} strokeWidth={2} />}>
                Download CV
              </ButtonLink>
              <Button size="sm">Small</Button>
              <Button size="sm" variant="secondary">Small</Button>
            </div>
            <div className="flex flex-wrap items-center gap-md">
              <Button disabled>Disabled</Button>
              <Button variant="secondary" disabled>Disabled</Button>
              <Button icon={<Send size={20} strokeWidth={2} />}>Send message</Button>
            </div>
          </div>
        </section>

        <section aria-labelledby="cards">
          <SectionHeading id="cards" note="24px radius and a soft ink-tinted shadow. Linked cards lift 2px on hover. Pastels carry ink text only.">
            Cards
          </SectionHeading>
          <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
            {cardTones.map((tone) => (
              <Card key={tone} tone={tone} as="article">
                <h3>{tone[0].toUpperCase() + tone.slice(1)}</h3>
                <p className="mt-sm text-ink">Card on the {tone} surface. Body text stays in ink.</p>
                <p className="mt-sm text-body-sm text-ink-soft">Secondary text in ink-soft.</p>
              </Card>
            ))}
            <Card tone="white" as="article" interactive flush>
              <div className="flex aspect-[16/9] items-center justify-center bg-surface-mist px-lg text-center text-body-sm font-semibold text-ink-soft">
                TODO: project screenshot
              </div>
              <div className="flex flex-col gap-3 p-lg">
                <div className="flex flex-wrap gap-2">
                  <Badge tone="status">Practice project</Badge>
                  <Badge tone="tech">WordPress</Badge>
                </div>
                <h3>
                  <a href="#cards" className="after:absolute after:inset-0">
                    Linked project card
                  </a>
                </h3>
                <p className="text-ink-soft">One sentence about what it is. Hover for the lift, Tab for the ring.</p>
              </div>
            </Card>
          </div>
        </section>

        <section aria-labelledby="badges">
          <SectionHeading id="badges" note="Pill labels for tech and project status. Not interactive.">
            Badges
          </SectionHeading>
          <div className="flex flex-col gap-md rounded-lg bg-surface-white p-lg shadow-soft">
            <div className="flex flex-wrap gap-2">
              <Badge tone="status">Thesis project</Badge>
              <Badge tone="status">Practice project</Badge>
              <Badge tone="status">Personal project</Badge>
              <Badge tone="status">Live</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="tech">React</Badge>
              <Badge tone="tech">Node.js</Badge>
              <Badge tone="tech">WordPress</Badge>
              <Badge tone="blush">TODO: skill</Badge>
              <Badge tone="mist">TODO: skill</Badge>
            </div>
          </div>
        </section>

        <section aria-labelledby="inputs">
          <SectionHeading id="inputs" note="White fill with a 2px border-strong outline, a label above and help or feedback below. Feedback is icon plus words.">
            Inputs
          </SectionHeading>
          <form
            className="grid gap-lg rounded-lg bg-surface-white p-lg shadow-soft md:grid-cols-2"
            aria-label="Input states demo"
            noValidate
          >
            <TextField id="sg-name" label="Name" placeholder="Jane Doe…" help="So I know who to reply to." autoComplete="off" />
            <TextField id="sg-email" label="Email" type="email" defaultValue="hello@example" error="Please enter a full email address, like name@example.com." autoComplete="off" />
            <TextField id="sg-ok" label="Subject" defaultValue="Hello!" success="Looks good." autoComplete="off" />
            <TextField id="sg-disabled" label="Disabled" placeholder="Can’t type here…" disabled />
            <div className="md:col-span-2">
              <TextAreaField id="sg-message" label="Message" placeholder="Say hi, or tell me about the role…" help="A few sentences is plenty." />
            </div>
          </form>
        </section>

        <section aria-labelledby="fan-art">
          <SectionHeading id="fan-art" note="Layout for the About page's hobbies image. Artwork, alt text and credit are placeholders until chosen.">
            Fan art frame
          </SectionHeading>
          <div className="grid items-start gap-xl md:grid-cols-2">
            <FanArtFrame artist="TODO: artist name" />
            <Card tone="petal">
              <h3>How credits work</h3>
              <ul className="mt-sm list-disc space-y-2 pl-5">
                <li>The credit sits right under the image, always visible.</li>
                <li>The artist’s name links to the original post or profile.</li>
                <li>Alt text describes the picture. It is not the credit.</li>
                <li>TODO: choose the artwork and get the artist’s permission.</li>
              </ul>
            </Card>
          </div>
        </section>

        <section aria-labelledby="shapes">
          <SectionHeading id="shapes" note="Radii, shadows and motion. Under reduced motion, nothing here moves.">
            Shapes and motion
          </SectionHeading>
          <div className="grid gap-lg md:grid-cols-2">
            <div className="rounded-lg bg-surface-white p-lg shadow-soft">
              <h3 className="mb-md text-body-lg">Radii</h3>
              <ul className="flex flex-wrap items-end gap-md">
                {[
                  ["sm", "rounded-sm"],
                  ["md", "rounded-md"],
                  ["lg", "rounded-lg"],
                  ["xl", "rounded-xl"],
                  ["full", "rounded-full"],
                ].map(([name, cls]) => (
                  <li key={name} className="flex flex-col items-center gap-2 text-body-sm">
                    <div className={`size-16 bg-surface-blush ${cls}`} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-surface-white p-lg shadow-soft">
              <h3 className="mb-md text-body-lg">Shadows</h3>
              <ul className="flex flex-wrap gap-lg">
                <li className="flex flex-col items-center gap-2 text-body-sm">
                  <div className="size-16 rounded-lg bg-surface-petal shadow-soft" />
                  soft
                </li>
                <li className="flex flex-col items-center gap-2 text-body-sm">
                  <div className="size-16 rounded-lg bg-surface-petal shadow-lift" />
                  lift
                </li>
              </ul>
            </div>
            <div className="rounded-lg bg-surface-white p-lg shadow-soft">
              <h3 className="mb-md text-body-lg">Spacing scale</h3>
              <ul className="flex flex-col gap-2 text-body-sm">
                {[
                  ["xs 4", "w-xs"],
                  ["sm 8", "w-sm"],
                  ["md 16", "w-md"],
                  ["lg 24", "w-lg"],
                  ["xl 32", "w-xl"],
                  ["2xl 48", "w-2xl"],
                  ["3xl 64", "w-3xl"],
                  ["4xl 96", "w-4xl"],
                ].map(([label, cls]) => (
                  <li key={label} className="flex items-center gap-md">
                    <span className="w-16 tabular-nums">{label}</span>
                    <span className={`h-3 rounded-full bg-accent-blue ${cls}`} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-surface-white p-lg shadow-soft">
              <h3 className="mb-md text-body-lg">Motion</h3>
              <p className="text-body-sm text-ink-soft">
                Hero rise: 12px and a fade over 300ms, once on load. Reload to replay.
              </p>
              <div className="mt-md rounded-lg bg-surface-mist p-lg motion-safe:animate-rise">
                <p className="font-semibold">I rise in on load.</p>
              </div>
              <p className="mt-md text-body-sm text-ink-soft">Hover lift: 2px over 200ms. Press: 0.96 over 150ms.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
