import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { contentKinds, validateEntry, type ContentEntry } from "../src/lib/content-schema";

import { site } from "../src/config/site";

const root = fileURLToPath(new URL("../", import.meta.url));
export function generateContent(projectRoot = root) {
  const entries: ContentEntry[] = [];
  for (const kind of contentKinds) {
    const directory = resolve(projectRoot, "src/content", kind);
    mkdirSync(directory, { recursive: true });
    for (const filename of readdirSync(directory).filter((name) => name.endsWith(".md"))) {
      const source = matter(readFileSync(resolve(directory, filename), "utf8"));
      // Draft bodies and metadata are never copied into browser-importable output.
      if (source.data["published"] === false) continue;
      const entry = validateEntry(source.data, source.content, kind);
      if (entries.some((other) => other.kind === kind && other.slug === entry.slug))
        throw new Error(`Duplicate ${kind} slug: ${entry.slug}`);
      if (
        entry.cover?.startsWith("/") &&
        !existsSync(resolve(projectRoot, "public", entry.cover.slice(1)))
      )
        throw new Error(`Missing cover: ${entry.cover}`);
      entries.push(entry);
    }
  }
  entries.sort((a, b) => {
    if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
    if (a.order !== undefined) return -1;
    if (b.order !== undefined) return 1;
    if (a.date && b.date) return b.date.localeCompare(a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return a.title.localeCompare(b.title);
  });
  const output = resolve(projectRoot, "src/content/published.json");
  const json = JSON.stringify(entries, null, 2) + "\n";
  if (!existsSync(output) || readFileSync(output, "utf8") !== json) writeFileSync(output, json);
  const paths = [
    "/",
    "/about",
    "/resume",
    "/contact",
    "/404",
    ...contentKinds
      .filter((kind) => entries.some((e) => e.kind === kind))
      .map((kind) => `/${kind}`),
    ...entries.map((e) => `/${e.kind}/${e.slug}`),
  ];
  const origin = site.url;
  writeFileSync(
    resolve(projectRoot, "public/sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths
      .filter((path) => path !== "/404")
      .map((path) => `<url><loc>${origin}${path}</loc></url>`)
      .join("")}</urlset>\n`,
  );
  writeFileSync(
    resolve(projectRoot, "public/robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
  );
  writeFileSync(resolve(projectRoot, "public/CNAME"), new URL(origin).hostname + "\n");
  return paths;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const paths = generateContent();
  console.log(`Content validated. ${paths.length} public paths; drafts excluded.`);
}
