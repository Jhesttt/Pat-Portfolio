# Patricia Arevalo — Portfolio v2

Next.js (App Router), TypeScript and Tailwind CSS. Visual identity lives in [`DESIGN.md`](./DESIGN.md).

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server at http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm run contrast` | WCAG AA check of every colour pairing in light and dark, plus drift checks for the generated theme and the dark mapping |
| `npm run design:lint` | Lint `DESIGN.md` (Google design.md CLI, run through `npx`) |
| `npm run design:tokens` | Regenerate `src/styles/tokens.css` from `DESIGN.md` |
| `npm run check` | Lint, typecheck, contrast and build in one go |

Edit colours, type sizes, radii or spacing in `DESIGN.md`, then run `npm run design:lint` and `npm run design:tokens`.

## Dev-only pages

`/styleguide` shows the tokens and components. It returns a 404 in production builds.

## Environment variables (later phases)

`RESEND_API_KEY` and `CONTACT_TO_EMAIL` power the contact form. Keep them in `.env.local` and never commit `.env*` files.
