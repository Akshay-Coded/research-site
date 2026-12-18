# Portfolio: ML engineering and research

Next.js 16, TypeScript, Tailwind CSS 4, Keystatic for editing content, KaTeX for maths.

    npm install
    npm run dev        # http://localhost:3000

## Editing content

Run `npm run dev` and open **http://localhost:3000/keystatic**. Every piece of text, every project, timeline entry, note and photo is editable there; saving writes files in `content/` (photos go to `public/images/`), and the site picks the change up on refresh.

The editor saves in one of two places (`lib/editor.ts`):

- **`npm run dev`**: to files in `content/` on this computer. Commit and push them yourself.
- **The live site** (`/keystatic` on Vercel): as commits to `Akshay-Coded/research-site`. Sign in with GitHub; only accounts with write access can save. Each save commits to `main`, and Vercel redeploys in a minute or two.

The live editor stays off (404) until these environment variables are set in Vercel: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` and `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.

One-time setup of the GitHub App that issues them:

1. Stop any running `npm run dev`, run `npm run dev:github`, and open `/keystatic` at the address it prints, with `127.0.0.1` in place of `localhost`.
2. Follow the setup page: it creates a GitHub App on the Akshay-Coded account and writes the four variables to `.env` (ignored by git).
3. Install the app on the `research-site` repository when GitHub asks.
4. Copy the four variables from `.env` into Vercel (Project → Settings → Environment Variables), then redeploy.
5. In the GitHub App's settings (GitHub → Settings → Developer settings → GitHub Apps), add the callback URL `https://<your-site>.vercel.app/api/keystatic/github/oauth/callback`.

You can also edit the files directly; they are plain JSON and Markdown.

## Where things live

- `keystatic.config.ts`: the editor's forms: one per content file or collection.
- `content/settings/*.json`: profile and homepage text, About page, research interests and reading, CV.
- `content/projects/*.json`, `content/timeline/*.json`: one file per project or timeline entry. Projects are listed highest number first; the timeline is sorted by start date.
- `content/notes/*.mdoc`: research notes, Markdown with YAML frontmatter. Write maths as `$x$` or `$$ ... $$`. Rendered by `components/NoteBody.tsx`.
- `lib/site.ts`: reads the content (`getSite()`) and shapes it for the pages. Site structure (`nav`) lives here too.
- `lib/figures.ts`: geometry for the figures (loss landscape with gradient-descent paths, Gray–Scott contours). Computed at build time; no chart library.
- `scripts/gray-scott.mjs`: runs the Gray–Scott solver once and saves the field to `lib/gray-scott-field.json` for Fig. 2. Re-run it (`node scripts/gray-scott.mjs`) only to change the pattern.
- `app/globals.css`: identity tokens (paper, ink, graphite, plate, oxblood), paper grain and the figure-plate dot lattice.

## Identity rules

- Newsreader for headings and display, IBM Plex Sans for reading, IBM Plex Mono for figure labels and metadata.
- Oxblood (`#6a231c`) is the only accent: the mark, box tabs, figure and project numbers, small labels, link underlines, the CV spine. Never body text or headings.
- Figures are numbered across the whole site (Fig. 1 on the homepage, Fig. 2 for the current project, and so on).
- Notes read in a 38rem column; project pages may go to the full page width (`page-width` in `app/globals.css`, 1480px).

## Motion

- Add `data-reveal` to any element to fade it up as it scrolls into view (`style={{ "--d": 2 }}` staggers it). `components/Motion.tsx` does the observing; an inline script in `app/layout.tsx` adds a `js` class first, so nothing is hidden when scripts don't run.
- Fig. 1, the Lorenz attractor, draws its orbit on load; now and then a faint teal glint follows the flow (`components/LorenzFigure.tsx`).
- The hero's training-run panel (`components/TrainingLog.tsx`) is a seeded simulation, not real data. It pauses when off-screen.
- Fig. 2 (`components/GrayScottFigure.tsx`) grows from the centre when scrolled into view; Fig. 3 (`components/PipelineFigure.tsx`) shows gradients flowing along its arrows. The "Currently learning" bars (`components/LearningLog.tsx`) fill in when scrolled into view.
- The contact section shows a live clock from `person.timeZone` and the `person.availability` line.
- On screens 1560px and wider, a section rail runs down the left margin (`components/ScrollRail.tsx`).
- Everything respects `prefers-reduced-motion`: animations stop and content shows in its final state.

## Pages

| Route | Source | Content from |
|---|---|---|
| `/` | `app/page.tsx` | everything, through `getSite()` |
| `/work` | `app/work/page.tsx` | `allProjects` |
| `/work/[slug]` | `app/work/[slug]/page.tsx` | each project's `caseStudy` |
| `/research` | `app/research/page.tsx` | `interests`, `readingList`, `learning`; `publications` appears once it has an entry |
| `/notes`, `/notes/[slug]` | `app/notes/` | `content/notes/*.mdoc` |
| `/about` | `app/about/page.tsx` | `about`, `spec`, `person`. Upload your photo in the editor (About page); until then a placeholder frame shows |
| `/timeline` | `app/timeline/page.tsx`, `components/TimelineList.tsx` | `content/timeline/*.json`: dates, location, type, description, photos and links per entry. Entries without a photo show a placeholder frame |
| `/cv` | `app/cv/page.tsx` | experience, projects, publications, awards, service, toolkit. Print it from the browser to get a PDF |

To add a project, create one in the editor (Work → Projects); its case-study page is generated automatically. Tick "Feature on the homepage" on one project to show it large. Figures are drawn by code, so they belong to one project: set "Figures" to the GrayDiff option only on GrayDiff, or "None" for any other featured project. A title written as "Name: subtitle" shows the name large and the subtitle beneath it. The counts in the contents spines (projects, notes) are computed from the data.
