# Developer Portfolio

Personal software engineering portfolio built with Next.js App Router and static HTML export. It solves the need for a fast, self-contained showcase of real software projects, technical capabilities, and bilingual (English/Indonesian) background details without requiring a backend database.

## Verified Features

- Static-exported multi-route site (`output: "export"`) ready for GitHub Pages or static edge hosting
- Bilingual EN/ID switcher persisted in `localStorage` with browser language fallback (`LanguageContext`)
- Light/Dark/System theme toggle via `next-themes` and CSS custom properties
- Searchable and paginated technology starter packs grid (`SkillsMatrix`)
- Filterable real-world project showcase (`ProjectsSection` / `ProjectsFilter`) with dedicated static case-study routes (`/projects/[slug]`)
- One-click email clipboard copy with fallback (`EmailCopyButton`) (downloadable CV currently disabled to keep phone details private)

## Tech Stack

- Framework: Next.js `16.5.1` (App Router, Turbopack, static export)
- UI Library: React `19.3.1`, React DOM `19.3.1`
- Language: TypeScript `6.0.3`
- Styling: Tailwind CSS `4.3.5`, `@tailwindcss/postcss `4.3.5`
- Icons & Theme: `lucide-react` `1.91.0`, `next-themes` `0.4.6`
- Tooling & Verification: ESLint `10.17.0`, `eslint-config-next` `16.5.1`, `node:test`

## Screenshots

Screenshots are not yet included in this branch. Capture and place them under `docs/screenshots/` for the following screens:

- `docs/screenshots/home-hero-light.png` - Home page hero and navigation bar (light theme)
- `docs/screenshots/home-projects-dark.png` - Projects section with category filter (dark theme)
- `docs/screenshots/project-case-study.png` - Dynamic project detail page (`/projects/lapak-digital-mobile`)
- `docs/screenshots/mobile-menu.png` - Responsive mobile layout and navigation drawer

```markdown
![Home Page](docs/screenshots/home-hero-light.png)
![Projects Section](docs/screenshots/home-projects-dark.png)
```

## Prerequisites & Setup

- Node.js `>= 20.9.0` (tested on `v24.20.0`)
- npm `>= 10` (tested on `11.19.0`)

### Installation

```bash
git clone <your-repo-url>
cd Portofolio
npm ci
```

### Configuration & Database

- No `.env` file or database setup is required. All portfolio content is stored as typed TypeScript modules in `src/data/`.
- Static assets live under `public/` (`public/images/AboutMeImage.jpg`). Downloadable CV is disabled by default (`cvUrl: undefined` in `src/data/about.ts`).
- GitHub Pages deployment is configured in `.github/workflows/deploy.yml` (exports `./out`). Cloudflare static asset config is defined in `wrangler.json`.

### Running Locally

Development server:

```bash
npm run dev
```

Production static export build (outputs to `out/`):

```bash
npm run build
```

Serve the built static output locally (for previewing `out/`):

```bash
npx serve out
```

## Folder Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages build & deploy workflow
├── public/
│   ├── icons/                     # Local technology icons
│   └── images/                    # Portrait image
├── src/
│   ├── app/
│   │   ├── globals.css            # Theme tokens and Tailwind v4 setup
│   │   ├── layout.tsx             # Root layout with Theme & Language providers
│   │   ├── not-found.tsx          # Custom 404 page
│   │   ├── page.tsx               # Main landing page sections
│   │   └── projects/[slug]/       # Static case-study pages
│   ├── components/                # UI sections and interactive controls
│   ├── context/                   # Bilingual EN/ID React context
│   ├── data/                      # Typed portfolio, skills, experience & project data
│   └── lib/                       # Utility helpers
├── tests/portfolio.test.mjs       # Data integrity & static export HTTP tests
├── eslint.config.mjs              # ESLint 10 + Next.js flat config
├── next.config.ts                 # Static export configuration
└── wrangler.json                  # Cloudflare static asset configuration
```

## Running Tests & Quality Checks

The automated test suite validates `src/data/projects.ts` entries, public assets, and the generated static HTML routes inside `out/`, so run `npm run build` before `npm test`:

```bash
npm run typecheck
npm run lint
npm run build
npm test
```
