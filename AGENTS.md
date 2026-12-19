<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Portfolio architecture

- Keep the TanStack route shell and shared navigation in the root route; each content page owns its metadata so direct URLs remain meaningful.
- Keep editable identity, education, skills, experience, certifications, achievements, site settings and page prose in dedicated src/config modules; shared sections consume them so ordinary updates never require layout edits.
- Publish Markdown through the build-time validator into published.json; never import raw content folders into browser modules, so draft bodies cannot ship.
- Collections and detail pages share browser-safe rendering and typed metadata; empty collections are excluded from navigation and static exports.
- GitHub Pages builds disable the server adapter and prerender every public path; prepare-pages refuses incomplete output, avoiding server rewrite dependencies.
- Use directory-style trailing-slash URLs for internal links so static prerendering and direct GitHub Pages visits avoid trailing-slash redirect loops.
- Theme preference is applied after hydration and persisted locally; system changes apply only without a manual preference.
- Keep optional professional credentials in typed configuration with explicit evidence levels; empty arrays must render no sections to avoid implying unverified qualifications.
- Prerender a dedicated /404 page but exclude it from the sitemap; static packaging requires its HTML and replaces the previous artifact to prevent stale pages.
- Keep publishing and packaging helpers callable with an isolated project root so privacy and static-output safeguards are tested without adding fictional public content.
- Independent development and GitHub Pages builds use local portrait assets; the preview may use its CDN pointer, while independent artifacts embed their own copy to avoid a runtime hosting dependency.
- Shared buttons use at least 44px touch targets; mobile navigation restores focus on Escape and closes at the desktop breakpoint to prevent hidden-menu state.

- Generate sitemap, robots and CNAME from src/config/site.ts so domain changes have one source of truth.
