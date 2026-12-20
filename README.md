# John AKECH — Engineering Portfolio

An independently maintained professional portfolio for John AKECH, an MSIT Professional Track student at Carnegie Mellon University Africa, Kigali, Rwanda, expected graduation 2028.

**Infrastructure Engineering | Cloud & Distributed Systems | Intelligent Systems**

John AKECH is a Master of Science in Information Technology student at Carnegie Mellon University Africa with interests in computing infrastructure, cloud technologies, distributed systems, and automation. He is developing his technical foundation through graduate study, hands-on practice, and independent learning. He is open to Summer 2027 internship opportunities in infrastructure, cloud, and DevOps engineering. The site supports ongoing publication of authentic projects, laboratory documentation, and engineering notes; it does not claim experience or qualifications that have not been supplied.

Production destination: **https://jakech.me**. The GitHub Actions workflow deploys the static site to GitHub Pages on updates to `main`.

## Copyright and third-party materials

- Copyright in John AKECH's original personal branding, biography, portrait, custom design, written publications, and project documentation is reserved. See [COPYRIGHT.md](COPYRIGHT.md) for the usage notice.
- The package is marked `private` and `UNLICENSED`; this does not add an open-source license or grant reuse rights for original personal materials.
- Dependency and third-party licenses remain controlled by their upstream packages and must be preserved. The repository does not replace or supersede those licenses.
- Publicly available source does not constitute permission to reproduce owner-controlled personal materials.

## Design and integrity

- An architectural/editorial visual system with porcelain, deep navy, slate, and teal theme tokens; system fonts keep rendering and delivery independent.
- Shared compact navigation, an original JA monogram and favicon, keyboard controls, and light/dark themes.
- The homepage prioritizes the profile, completed projects, and concise technical interests rather than conceptual diagrams or decorative system artwork.
- Seven technical focus areas represent interests, not experience. Optional skills have explicit evidence levels.
- Collections with no published entries have no navigation links or static collection exports.
- No fabricated employment, certifications, projects, posts, statistics, or portraits.
- No contact form, database, authentication, trackers, paid APIs, or hosting-service dependency at runtime.
- The authorized portrait is self-hosted in `public/images/`. A real résumé PDF can be added later; unavailable downloads remain hidden.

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
src/config/profile.ts           Identity, contact, links, portrait and résumé path
src/config/education.ts         Education history
src/config/skills.ts            Technical interests, agent lifecycle, and evidence-classified skills
src/config/{experience,certifications,achievements}.ts
                                Optional verified professional information
src/config/page-content.ts      Editable page prose and metadata
src/content/{projects,labs,notes}/*.md
src/content/published.json      Generated published content; do not hand-edit
docs/content-templates/         Unpublished project, lab and note starters
src/components/                 Shared presentation and Markdown rendering
src/routes/                     File-based home, about, résumé, contact, collections, details
src/lib/                        Content schema, lookups and metadata helpers
src/styles.css                  Theme tokens, layout, print/reduced-motion rules
src/test/                       Integrity, routing and publishing tests
public/images/brand/            John AKECH wordmark logo
public/                         Favicon, generated sitemap/robots, images and documents
public/CNAME                    Generated from the canonical site origin
vite.config.ts                  Explicit static paths and Pages configuration
```

Empty directories need not be committed; content validation creates collection directories as necessary. Professional experience and certifications use typed configuration, not currently Markdown.

TanStack Start uses file-based routing: each `.tsx` file in `src/routes/` defines a route, while `src/routes/__root.tsx` provides the shared shell. `src/routeTree.gen.ts` is generated; do not edit it manually.

## Technical direction

The About page presents seven technical focus areas. The first six remain centered on computing systems, cloud and distributed systems, networking and cybersecurity, software and automation, containers, and reliability. The seventh, **AI Agents & Agentic Systems Engineering**, frames agent development as an infrastructure and operations discipline rather than a generic AI category.

The agent lifecycle is maintained once in `src/config/skills.ts` and organized as:

1. **Development & Evaluation — Build:** agent architecture and orchestration, agent frameworks and tooling, multi-agent coordination, tool integration, Kubernetes diagnostics, testing, and task/response evaluation.
2. **Deployment & Scalability — Deploy and Scale:** managed and containerized runtimes, sessions and memory, Kubernetes integrations, and scale. Google Cloud Agent Runtime, GKE, and Cloud Run are examples of vendor-specific options, not requirements for agent engineering. MCP is a standardized integration mechanism for connecting applications with tools and external systems; MCP does not itself grant safe access. Authentication, authorization, scoped permissions, and policy enforcement remain necessary.
3. **Security & Governance — Govern:** workload identity, SPIFFE, Zero Trust, keyless authentication, least privilege, tool policy, auditability, and human oversight. Governance is part of dependable system design.
4. **Observability & Optimization — Optimize:** agent and tool-call traces, evaluation, latency and token budgets, cost, documentation, and operational reliability. These extend established platform, reliability, and observability practices.

The homepage summarizes the lifecycle in the engineering landscape. The About page contains the full stage descriptions and concept lists, available through keyboard-accessible disclosures. The résumé summarizes the area without duplicating its entire taxonomy. All seven domains are labeled **Technical Interest**, while `technicalSkills` remains a separate evidence-classified list. Do not describe a listed interest as Currently Learning, Hands-on Experience, or Demonstrated Competence unless there is evidence.

The names **Agent Development Kit (ADK)**, **Agents CLI**, **Agent Runtime**, **Agent Identity**, **Agent Gateway**, **Memory Bank**, **Google Kubernetes Engine (GKE)**, **Cloud Run**, and the Cloud Trace, Cloud Logging, and Cloud Monitoring services refer to Google-specific products or tools. Agent patterns, MCP, Kubernetes, SPIFFE, and OpenTelemetry are independent concepts or projects; no single vendor stack is required.

### Established visual system

The interface retains an engineering-editorial identity, semantic theme tokens, local IBM Plex typography, and existing responsive breakpoints. Keep new layouts aligned to these roles rather than introducing one-off colors or decorative AI motifs.

| Role             | Light     | Dark      |
| ---------------- | --------- | --------- |
| Page background  | `#F7F8F5` | `#101C29` |
| Raised surface   | `#FFFFFF` | `#192B3B` |
| Primary text     | `#132638` | `#EDF2F4` |
| Secondary text   | `#4B6070` | `#A8BAC8` |
| Action and focus | `#006D77` | `#65D4C5` |
| Subtle surface   | `#EEF2F0` | `#142433` |
| Input boundary   | `#718589` | `#7891A4` |

Display text uses Georgia, body copy uses system UI fonts, and technical labels use system monospace fonts. Do not add a remote font dependency. The core text-color pairs were previously measured above WCAG AA contrast for normal text; recheck after changing tokens. Focus visibility, contrast, keyboard access, semantic headings, touch targets, reduced motion, and print behavior must be retained. No full WCAG conformance claim is made.

The header wordmark is the local SVG at `public/images/brand/john-akech-logo.svg`; the small browser icon remains `public/favicon.svg`. Use the source taxonomy in `src/config/skills.ts` for interests and the semantic CSS variables in `src/styles.css` for styling.

### Official technical references

- [Agent Development Kit](https://google.github.io/adk-docs/) — agent frameworks, workflows, tools, evaluation, and tracing.
- [Agents CLI](https://google.github.io/agents-cli/) — development, evaluation, deployment, and observability lifecycle tooling.
- [Google Cloud Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime), [Cloud Run](https://cloud.google.com/run/docs/overview/what-is-cloud-run), and [Google Kubernetes Engine](https://cloud.google.com/kubernetes-engine/docs) — examples of managed, serverless, and Kubernetes deployment options.
- [Google Cloud agent platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview) — product-specific Agent Identity, Agent Gateway, and Memory Bank capabilities.
- [Model Context Protocol](https://modelcontextprotocol.io/introduction) and its [authorization guidance](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/authorization) — standardized integrations do not replace authentication or access-control design.
- [SPIFFE](https://spiffe.io/docs/latest/spiffe-about/overview/) — workload identity and short-lived identity documents.
- [Kubernetes authorization](https://kubernetes.io/docs/reference/access-authn-authz/authorization/) — API access-control concepts.
- [OpenTelemetry](https://opentelemetry.io/docs/) and [Google Cloud agent observability](https://docs.cloud.google.com/stackdriver/docs/observability/agent-observability) — vendor-neutral instrumentation concepts and a vendor-specific observability implementation.

## Prerequisites and installation

- Node.js 22 LTS (includes npm), Git, and Git Bash on Windows.
- Bun 1.4.5 for reproducible installation from the committed `bun.lock` (the same version is used by CI).

In Windows Git Bash:

```bash
git clone https://github.com/jakech-sys/jakech-sys.github.io.git
cd jakech-sys.github.io
bun install --frozen-lockfile
npm run dev
```

Open the local URL printed by Vite. Use `bun install --frozen-lockfile` for setup; avoid `npm install`, which does not install from the committed Bun lockfile.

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
| `npm run build:pages`            | Build and prepare the GitHub Pages artifact used by CI          |
| `npm run assets:verify`          | Check that the authorized local portrait is available           |
| `npm run preview`                | Vite preview; not a replacement for testing the static artifact |

## Everyday development

1. Edit typed profile information, Markdown, images, or presentation.
2. After changing Markdown, run `npm run content:validate`, then restart local development if the new paths are not yet visible. Markdown is intentionally not fetched at runtime.
3. Check the browser, run lint, type checks, and tests.
4. Build and inspect the static output as described below.
5. Commit and push to `main`; the workflow validates and deploys approved changes.
6. Verify the updated public site and direct page refreshes.

The content script regenerates `published.json`, `public/sitemap.xml`, `public/robots.txt`, and `public/CNAME`. Do not edit these outputs manually; run content validation and include its generated results with content changes.
This root README is the canonical setup, maintenance, design, and release guide. The three Markdown files in `docs/content-templates/` are reusable authoring starters, and Markdown under `src/content/` is the content system's source format; neither is duplicate documentation.

## Add projects, labs, and engineering notes

Create a `.md` file in the appropriate directory:

- `src/content/projects/` → `/projects/<slug>`
- `src/content/labs/` → `/labs/<slug>`
- `src/content/notes/` → `/notes/<slug>`

Start from the matching unpublished template in `docs/content-templates/`:

```bash
cp docs/content-templates/project.md src/content/projects/my-project.md
cp docs/content-templates/lab.md src/content/labs/my-lab.md
cp docs/content-templates/note.md src/content/notes/my-note.md
```

Each template has `published: false` and sections for documenting actual objectives, architecture, implementation, engineering decisions, security, testing, results, troubleshooting, limitations, lessons, and references. Replace the title, summary, slug, date, categories, and body with authentic details before publishing. The following metadata example is a **schema reference**, not a public portfolio entry.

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

Edit `src/config/profile.ts` for headline, location, availability, GitHub/LinkedIn links, email, and résumé PDF. Update education in `src/config/education.ts`, focus areas and technical skills in `src/config/skills.ts`, and prose/metadata in `src/config/page-content.ts`.

Add authentic, verified entries to the relevant files:

- `src/config/skills.ts`: `technicalSkills` with a level of `Technical Interest`, `Currently Learning`, `Hands-on Experience`, or `Demonstrated Competence`, and optional evidence URL.
- `src/config/experience.ts`: organization, position, employment type, location, dates, responsibilities, contributions, technologies, and accomplishments.
- `src/config/certifications.ts`: name, issuer, dates, optional verification URL, public credential ID, and badge.
- `src/config/achievements.ts`: title, organization, date, description, and optional supporting URL.

These sections automatically appear on the résumé when populated, with no presentation changes. Use ISO dates, HTTPS verification links, and evidence appropriate to the stated skill level. This typed configuration is checked by TypeScript, not the Markdown validator. Do not publish private credential identifiers. Course completion is not an industry certification.

### Résumé and photographs

Place a genuine PDF at `public/documents/john-akech-resume.pdf` and set `resumePdf` to `/documents/john-akech-resume.pdf`. Both home and résumé download actions become visible. Replace the file at the same path for later revisions. The web résumé has print-friendly formatting; it is not a fabricated PDF.

The authorized portrait is self-hosted at `public/images/profile/john-akech-portrait.jpg`, and `src/config/assets.ts` references it as `/images/profile/john-akech-portrait.jpg`. Replace that file with an authorized image to keep the same path. Builds verify the local file and do not download fallback assets; keep its size reasonable and check the crop at all screen sizes.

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

## Custom domain

`https://jakech.me` is the canonical origin in `src/config/site.ts`. Content validation derives `public/CNAME`, the sitemap, and robots sitemap URL from this value. Do not edit those generated files directly. If the domain changes, update the configured origin, run `npm run content:validate`, rebuild, and verify Pages settings, DNS, HTTPS, canonical URLs, and direct page refreshes.

## Security, privacy, and accessibility

No visitor data is collected by application code. Fonts use local system stacks, so pages do not request font files from a third party. External links use safe new-tab relationships. Markdown raw HTML is not enabled.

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

The configured production destination is **https://jakech.me**. The workflow deploys on pushes to `main`; check the latest Actions run and inspect the deployed pages after each release. No Lighthouse score, full accessibility audit, or security certification is claimed. No work in this update is committed, pushed, or deployed.
