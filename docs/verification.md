# Portfolio release verification

## Completed

- Authentic home, about, résumé and contact pages; shared navigation, JA branding, themes and print formatting.
- Optional typed skills with evidence levels, employment, certifications and achievements; empty sections remain hidden.
- Reusable Markdown collections/details, validation, draft exclusion, sitemap and page metadata.
- Dedicated static 404, complete-output packaging guard, stale-artifact removal and GitHub Actions deployment workflow.
- Independent local development, content publishing, deployment, rollback and future-domain documentation in the README.

## Verified checks

- **32 automated tests pass across five files.** Coverage includes identity, content/status/date/HTTPS validation, reading time, draft exclusion, populated collections, duplicate slugs, missing covers, incomplete static output, 404 packaging, stale artifact removal, theme preferences, root routing, Escape focus restoration and closing mobile navigation when resizing to desktop.
- **Lint passes with zero errors.** Six existing development-refresh warnings remain in shared UI components.
- **Automatic preview validation reports `build OK`**, including after correcting new theme-test typing errors. This does not establish that a GitHub Pages production export passed.
- **Content validation passes:** five prerender paths (home, about, résumé, contact and 404), with only the four content pages in the sitemap.
- **Latest browser review:** home, about, résumé, contact, projects, labs, notes, dedicated 404, unknown-page and missing-project fallbacks checked at 1280×1800, 768×1024, 390×844 and 320×740 in light and dark themes. All 80 combinations have no horizontal overflow, observed page runtime errors, axe-core 4.10.3 findings (WCAG 2 A/AA, WCAG 2.1 A/AA and best-practice rules), or visible link/button targets smaller than 44×44 pixels.
- **Visual fixes:** smaller circular mobile portrait, readable wrapping footer, consistent button touch targets, enlarged header links, active mobile navigation, correctly labelled education region, compact consistent missing-page layout and stable contact-link alignment.
- **Latest interaction checks:** keyboard skip-to-content, Escape returning focus to the menu button, active mobile page indication, link navigation closing the menu, desktop resizing clearing mobile-menu state, saved theme after refresh, reduced-motion scrolling and print-only résumé formatting. The supplied portrait loads successfully at all four widths.
- **Interactions checked:** system/manual themes, preference persistence after reload, manual precedence over system changes, mobile menu opening/Escape/link navigation/automatic closing, direct about refresh, missing-entry fallback, 404 return-home link, keyboard skip-to-content and print formatting.
- Core-page metadata and supplied GitHub/LinkedIn link destinations were checked. Unavailable résumé downloads and empty collection links remain absent.

## Limitations and remaining owner step

- A **GitHub Pages production build, static-artifact browser check, Actions deployment, HTTPS and public URL verification** have not been performed here. Put the source in `jakech-sys/jakech-sys.github.io`, choose GitHub Actions as the Pages source, and run the prepared workflow; the README gives exact commands and troubleshooting.
- Static packaging tests use isolated fixtures, not a claimed production export. Direct refresh checks were against the running preview, not GitHub Pages.
- A real portrait was supplied and is in use. No authentic published entry, PDF or credentials were supplied. Article search/filter/copy/math/related-navigation and populated credential sections need a browser check when real content is added. No fictional entries were published for testing.
- The automated accessibility review and keyboard checks do not certify full WCAG compliance. Manual testing with actual screen readers, physical devices and browsers other than Chromium was not performed. No Lighthouse score, dependency security audit or security certification is claimed.
- External Google fonts remain with local fallbacks; self-hosting can remove that third-party request while preserving font licenses.
- The future custom domain is unverified and intentionally unconfigured.
- The current table-of-contents parser expects unique plain-text headings; repeated headings and heading-like code lines need a later enhancement if encountered.

No Cloud resources, credentials or paid services are needed for the initial GitHub Pages user-site deployment.
