# John Akech — Engineering Portfolio

An independently maintained professional portfolio for John Akech, an MSIT Professional Track student at Carnegie Mellon University Africa, Kigali, Rwanda, expected graduation 2028.

**Infrastructure Engineering | Cloud & Distributed Systems**

The site supports Summer 2027 internship applications and ongoing publication of authentic projects, laboratory documentation, and engineering notes. It does not claim experience or qualifications that have not been supplied.

Production destination: **https://jakech-sys.github.io**. This is a configured destination, not a claim that deployment has occurred. The future domain `johnakec.dev` is not configured or assumed registered.

## Design and integrity

- Restrained navy, charcoal, off-white, slate, and teal; Inter and JetBrains Mono, with local fallback fonts.
- Shared compact navigation, an original JA monogram and favicon, keyboard controls, and light/dark themes.
- A meaningful technical-direction diagram, not an architecture claim about a completed project.
- Technology lists represent interests. Optional skills have explicit evidence levels.
- Empty projects, labs, and notes have no navigation links or static collection exports.
- No fabricated employment, certifications, projects, posts, statistics, or portraits.
- No contact form, database, authentication, trackers, paid APIs, or hosting-service dependency at runtime.
- John's supplied portrait is displayed on the home and contact pages. A real résumé PDF can be added later; unavailable downloads remain hidden.

## Architecture

React 19 and TypeScript use the TanStack Start route shell and Vite. Tailwind CSS v4 defines semantic theme tokens. Markdown is rendered with React Markdown, GFM tables, syntax highlighting, and KaTeX mathematics.

```text
Typed profile + verified credentials ──────────────────┐
                                                      │
Markdown + frontmatter → build-time validation         │
                         │                            │
                         ├→ published.json → pages ───┤
                         └→ sitemap + public paths    │
                                                      ↓
                                  shared navigation + route metadata
                                                      ↓
                               explicit build-time HTML prerendering
                                                      ↓
                       guarded static artifact → GitHub Pages (HTTPS)
```

Markdown source directories are not imported into browser modules. Draft bodies and metadata are excluded from generated `published.json`. All public paths are explicitly prerendered for GitHub Pages, which does not need a server or URL rewrites. The framework's server entry is used during preview/build, not by Pages hosting.

### Repository structure

```text
.github/workflows/deploy.yml     Validation and GitHub Pages deployment
scripts/content.ts              Markdown validation, manifest and sitemap
scripts/prepare-pages.ts        Complete static artifact, .nojekyll, 404.html
src/config/profile.ts           Identity, education, contact and focus areas
src/config/credentials.ts       Optional verified skills/experience/credentials
src/content/{projects,labs,notes}/*.md
src/content/published.json      Generated published content; do not hand-edit
src/components/                 Shared presentation and Markdown rendering
src/routes/                     Home, about, résumé, contact, collections, details
src/lib/                        Content schema, lookups and metadata helpers
src/styles.css                  Theme tokens, layout, print/reduced-motion rules
src/test/                       Integrity, routing and publishing tests
public/                         Favicon, sitemap, robots, images and documents
vite.config.ts                  Explicit static paths and Pages configuration
docs/verification.md            Observed checks and release limitations
roadmap.md                      Remaining release tasks
```

Empty directories need not be committed; content validation creates collection directories as necessary. Professional experience and certifications use typed configuration, not currently Markdown.

## Prerequisites and installation

- Node.js 22 LTS with npm, Git, and optionally VS Code.
- Bun 1.4.5 for reproducible installation from the committed `bun.lock` (also used by CI).

```sh
git clone https://github.com/jakech-sys/jakech-sys.github.io.git
cd jakech-sys.github.io
bun install --frozen-lockfile
npm run dev
```

The clone command applies after this source has been placed in the owner’s repository. Use the actual source repository URL if different. Follow the local server URL printed in your terminal.

An npm-only workstation can use `npm install` instead; this resolves dependencies without using `bun.lock`, so it is not identical to the locked CI install. Keep one authoritative lockfile; do not casually replace it. No Lovable subscription is needed to edit, run, publish content, or deploy this repository.

## Available scripts

| Command                          | Purpose                                                         |
| -------------------------------- | --------------------------------------------------------------- |
| `npm run dev`                    | Start local development with live updates                       |
| `npm run content:validate`       | Validate published Markdown, regenerate manifest/sitemap        |
| `npm run lint`                   | ESLint and formatting checks                                    |
| `npm run typecheck`              | TypeScript native checker, no emitted files                     |
| `npm run test -- --maxWorkers=2` | Run automated tests with capped parallelism                     |
| `npm run test:watch`             | Watch tests during development                                  |
| `npm run format`                 | Format source with Prettier                                     |
| `npm run build`                  | Validate content, then production build                         |
| `npm run build:dev`              | Build using development mode                                    |
| `npm run pages:prepare`          | Require complete prerendered HTML, create `dist-pages`          |
| `npm run preview`                | Vite preview; not a replacement for testing the static artifact |

## Everyday development

1. Edit typed profile information, Markdown, images, or presentation.
2. After changing Markdown, run `npm run content:validate`, then restart local development if the new paths are not yet visible. Markdown is intentionally not fetched at runtime.
3. Check the browser, run lint, type checks, and tests.
4. Build and inspect the static output as described below.
5. Commit and push to `main`; the workflow validates and deploys approved changes.
6. Verify the updated public site and direct page refreshes.

Keep generated `published.json` and `public/sitemap.xml` consistent with content when committing; CI regenerates them too.

## Add projects, labs, and engineering notes

Create a `.md` file in the appropriate directory:

- `src/content/projects/` → `/projects/<slug>`
- `src/content/labs/` → `/labs/<slug>`
- `src/content/notes/` → `/notes/<slug>`

The following is a **documentation template**, not a public portfolio entry. Replace the title, summary, date, and body with authentic information before publishing.

```yaml
---
title: Your actual entry title
slug: your-entry-slug
summary: An accurate one-sentence summary.
published: false
date: "2026-12-13"
categories: [Linux, Infrastructure]
status: Planned
# updated: '2026-12-14'
# repository: https://github.com/your-account/your-repository
# demo: https://your-actual-demo.example
# cover: /images/your-actual-diagram.svg
---
```

Required metadata: nonempty title and summary, a lowercase hyphenated slug, explicit boolean `published`, a valid quoted `YYYY-MM-DD` date, and at least one category. Projects/labs require `Planned`, `In Progress`, or `Completed`; notes may omit status. An updated date must not precede the publication date. Repository/demo links must use HTTPS. Covers must be HTTPS URLs or existing `/images/` files. Slugs must be unique within each collection. Published bodies must not be blank.

Set `published: true` only when ready. Invalid published metadata stops validation and deployment. Explicit drafts (`published: false`) are skipped before metadata validation, allowing incomplete work without shipping its metadata or body. Reading time is derived from content at approximately 200 words/minute.

Project body headings can include problem, objectives, architecture, stack, implementation, decisions, alternatives, trade-offs, security, deployment, testing, troubleshooting, actual results, lessons, and future improvements. Lab headings can cover objective, theory, architecture, environment, implementation, commands/configurations, observations, results, troubleshooting, verification, lessons, and references. These are authoring conventions, not mandatory invented results.

Markdown supports fenced language-tagged code with copy controls, images with meaningful alt text, tables, links, and inline/display math. `##` and `###` headings appear in the table of contents; use unique plain-text headings. The current simple table-of-contents parser does not disambiguate repeated headings or exclude heading-like lines inside code fences. Collections automatically provide search/category filters; details provide related and newer/older links.

Use an exported SVG/PNG/WebP architecture diagram with Markdown image syntax; executable Mermaid diagrams are not supported. Raw HTML is not executed. React Markdown filters unsafe URL protocols; do not enable raw-HTML plugins casually.

### Draft privacy

**Excluding a draft from the website does not make a public Git repository private.** Never commit sensitive drafts, private screenshots, credentials, identifiers, or confidential command output to a public repository. Git history and downloadable source remain accessible. Keep sensitive work outside this repository. Removing a leaked secret from the current file is insufficient: rotate the credential immediately.

## Update professional information

Edit `src/config/profile.ts` for headline, education, graduation, location, availability, GitHub/LinkedIn links, email, photo, and résumé PDF. Focus-area labels and topic lists are there too. Longer prose and some displayed identity strings remain in the page files; update those intentionally when identity changes.

Add verified entries to arrays in `src/config/credentials.ts`:

- `technicalSkills`: name, one of `Technical interest`, `Currently learning`, `Hands-on experience`, `Demonstrated competence`, optional supporting URL.
- `experience`: organization, position, employment type, location, dates, responsibilities, contributions, technologies, accomplishments.
- `certifications`: name, issuer, dates, optional verification URL, publicly appropriate credential ID and badge.
- `achievements`: title, organization, date, description and optional supporting URL.

These sections automatically appear on the résumé when populated, with no presentation changes. Use ISO dates, HTTPS verification links, and evidence appropriate to the stated skill level. This typed configuration is checked by TypeScript, not the Markdown validator. Do not publish private credential identifiers. Course completion is not an industry certification.

### Résumé and photographs

Place a genuine PDF at `public/documents/john-akech-resume.pdf` and set `resumePdf` to `/documents/john-akech-resume.pdf`. Both home and résumé download actions become visible. Replace the file at the same path for later revisions. The web résumé has print-friendly formatting; it is not a fabricated PDF.

The supplied portrait is referenced through `src/assets/john-akech-portrait.jpg.asset.json`. The profile configuration resolves its URL against a public asset-serving origin so it also loads on GitHub Pages. To replace it, upload the new consented photograph to Lovable Assets and update that import. For fully self-hosted images, place the photograph under `public/images/` and set `photo` to its `/images/...` path. Keep its size reasonable and test the crop at all screen sizes. If `photo` is empty, the technical-direction diagram remains visible.

For diagrams/screenshots, use compressed assets with descriptive filenames and Markdown alt text. `public/images/example.svg` is referenced as `/images/example.svg`, not `/public/images/example.svg`. Never include secrets or private account data in screenshots. Avoid hotlinking unstable external image sources.

## Static production build

On macOS/Linux:

```sh
GITHUB_PAGES=true npm run build
npm run pages:prepare
python3 -m http.server 4173 --directory dist-pages
```

PowerShell:

```powershell
$env:GITHUB_PAGES = 'true'
npm run build
npm run pages:prepare
python -m http.server 4173 --directory dist-pages
```

Browse `http://localhost:4173`, then directly open `/about/`, `/resume/`, `/contact/`, and any published detail URL and refresh. Do not deploy a default server-mode build: `GITHUB_PAGES=true` disables the server adapter. Prerendered HTML is expected for every published path and the dedicated `/404` fallback. The preparation script refuses incomplete output, replaces the previous artifact, copies the fallback to `404.html`, and writes `.nojekyll`. The 404 path is intentionally omitted from the sitemap.

The user-site repository has root-relative asset URLs; deploying to a project subpath such as `/portfolio/` needs separate base-path changes and testing.

## GitHub Pages setup and CI/CD

1. Create or use the GitHub repository **`jakech-sys.github.io`** under **`jakech-sys`**, and place this source on `main`.
2. In repository **Settings → Pages → Build and deployment**, select **GitHub Actions** as Source.
3. Ensure Actions are enabled. Review the workflow's `github-pages` environment and any required approvals.
4. Push an approved change to `main`, or open **Actions → Validate and deploy portfolio → Run workflow**.
5. Follow the build job: locked install, lint, TypeScript, content validation, tests, static build, guarded preparation, Pages configuration, and artifact upload.
6. The deploy job runs only after a successful build, using `actions/deploy-pages`.
7. Check the deployment's reported URL, then open the public site, check the new content, and refresh direct URLs.

The build job has read-only repository access; only deploy receives `pages: write` and `id-token: write`. No personal access token is required. A shared concurrency group cancels obsolete runs. Branch protection and environment approval settings are controlled by the owner; the workflow itself cannot tell whether a change has been reviewed.

### Troubleshooting and rollback

- **Install fails:** use the documented Bun version, inspect dependency logs, and ensure `bun.lock` matches `package.json`; do not remove the lock to hide a conflict.
- **Lint/type/test fails:** open the first failing step and fix its reported file or rule. Formatting is repairable with `npm run format`; run checks again.
- **Content fails:** verify quoted dates, booleans, required fields, unique slugs, project/lab status, and existing cover paths.
- **Prerender/preparation fails:** verify `GITHUB_PAGES=true`, review prerender logs, and inspect `<path>/index.html` in the build output. Never bypass the completeness guard with an SPA redirect hack.
- **Upload/deploy fails:** confirm Pages Source is GitHub Actions, inspect environment approvals and repository permissions, and read the deployment step logs.
- **Public 404 or old content:** confirm the deployment completed for the intended commit, refresh with cache disabled, and verify the repository name and generated HTML paths. Publishing a new entry requires a fresh build, not only a Markdown file on the server.
- **Assets fail:** use root-relative `/images/` or `/documents/` paths, exact filename case, and the whole `dist-pages` artifact.

To roll back, identify the last successful deployment's commit. In your own local clone, revert the problematic change with a new commit (`git revert <bad-commit>`), resolve conflicts if necessary, then push to `main`. The pipeline validates and deploys that restored state. Do not force-push or rewrite published history. Verify the resulting live site, rather than treating a green workflow as proof of every user interaction.

## Future custom domain

Do not add `CNAME` or point canonical metadata at `johnakec.dev` until registration and ownership are verified.

Once owned, follow GitHub's current **Managing a custom domain for your GitHub Pages site** and **Verifying your custom domain** documentation. Add the required ownership TXT record, configure the apex/`www` records using GitHub's current published values, then set the custom domain in Pages settings. Add a matching `public/CNAME` so future artifacts retain it. Enable **Enforce HTTPS** after GitHub provisions the certificate; confirm both domain variants resolve safely.

Cloudflare can provide DNS optionally. Start with DNS-only records while verifying GitHub Pages and certificate provisioning; proxying is not a requirement. Remove conflicting records and retain ownership verification. Update `profile.siteUrl`, the origin in `scripts/content.ts`, and `public/robots.txt` together; regenerate the sitemap, rebuild, and verify canonical URLs. The current origin is intentionally `https://jakech-sys.github.io`.

## Security, privacy, and accessibility

No visitor data is collected by application code. External fonts request Google-hosted font styles/files and can reveal visitor IP addresses to that provider; self-host fonts if stricter privacy/offline support is required. Respect font licenses when doing so. External links use safe new-tab relationships. Markdown raw HTML is not enabled.

GitHub Pages controls HTTPS and platform headers; this static repository cannot independently configure arbitrary server security headers, redirects, or authenticated private storage. Keep credentials out of all content and `public/`. Review dependency advisories regularly (`bun audit` or GitHub Dependabot) and preserve required dependency licenses. Do not treat tests as a security audit.

Semantic landmarks, visible focus, a skip link, accessible menu controls, responsive layouts, print rules, and reduced-motion rules are implemented. Do not claim full WCAG compliance or Lighthouse scores without running the respective audits. Newly added assets and long content need fresh accessibility and mobile checks.

## Maintenance and expansion

- Keep dependencies patched and rerun validation/tests/static checks after updates.
- Review internship availability, education, dates, links, and résumé periodically.
- Verify the deployed site after every release, including refreshed direct URLs.
- Keep an independent local clone and backups of genuine content/assets.
- Test both themes and phone/tablet/desktop sizes after layout changes.
- Generated content is public by design; keep private administration elsewhere.

Future APIs or a CMS should replace the content lookup boundary without mixing service calls into presentation. Introduce authenticated administration, a database, uploads, backups, or observability only for real requirements, with a new hosting model and explicit authorization. Containers, infrastructure automation, and orchestration are future engineering experiments, not initial runtime dependencies. Pages cannot run a private backend.

## Release status

See [docs/verification.md](docs/verification.md) for the checks actually performed and limitations. GitHub Pages deployment and a production static-artifact browser check require the owner's repository/workflow run. No deployment, Lighthouse score, full accessibility audit, or security certification is claimed.
