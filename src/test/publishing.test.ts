// @vitest-environment node
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { generateContent } from "../../scripts/content";
import { preparePages } from "../../scripts/prepare-pages";

const roots: string[] = [];
function fixtureRoot() {
  const root = mkdtempSync(join(tmpdir(), "portfolio-publishing-"));
  roots.push(root);
  mkdirSync(join(root, "public"), { recursive: true });
  for (const kind of ["projects", "labs", "notes"])
    mkdirSync(join(root, "src/content", kind), { recursive: true });
  return root;
}
function article(slug: string, published = true) {
  return `---\ntitle: Publishing test fixture\nslug: ${slug}\nsummary: Test-only content\npublished: ${published}\ndate: '2026-12-12'\ncategories: [Linux]\n---\n## Objective\nFixture body for testing.\n`;
}
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});
describe("Build-time publishing", () => {
  it("excludes draft metadata and bodies from the browser output and sitemap", () => {
    const root = fixtureRoot();
    writeFileSync(
      join(root, "src/content/notes/private.md"),
      "---\npublished: false\nsecret: PRIVATE_DRAFT_SENTINEL\n---\nPRIVATE_DRAFT_SENTINEL",
    );
    generateContent(root);
    expect(JSON.parse(readFileSync(join(root, "src/content/published.json"), "utf8"))).toEqual([]);
    expect(readFileSync(join(root, "public/sitemap.xml"), "utf8")).not.toContain(
      "PRIVATE_DRAFT_SENTINEL",
    );
  });
  it("exports only populated collections and their published detail paths", () => {
    const root = fixtureRoot();
    writeFileSync(join(root, "src/content/notes/fixture.md"), article("fixture"));
    const paths = generateContent(root);
    expect(paths).toContain("/notes");
    expect(paths).toContain("/notes/fixture");
    expect(paths).not.toContain("/projects");
    expect(paths).not.toContain("/labs");
  });
  it("rejects duplicate slugs in the same collection", () => {
    const root = fixtureRoot();
    for (const name of ["one", "two"])
      writeFileSync(join(root, `src/content/notes/${name}.md`), article("same-slug"));
    expect(() => generateContent(root)).toThrow("Duplicate notes slug: same-slug");
  });
  it("rejects published entries with missing local covers", () => {
    const root = fixtureRoot();
    writeFileSync(
      join(root, "src/content/notes/fixture.md"),
      article("fixture").replace(
        "categories: [Linux]",
        "categories: [Linux]\ncover: /images/missing.png",
      ),
    );
    expect(() => generateContent(root)).toThrow("Missing cover: /images/missing.png");
  });
});
describe("Static packaging", () => {
  it("refuses output without HTML for every public page", () => {
    const root = fixtureRoot();
    mkdirSync(join(root, "dist/client"), { recursive: true });
    writeFileSync(join(root, "dist/client/index.html"), "HOME");
    expect(() => preparePages(root)).toThrow("Static export is incomplete");
  });
  it("uses the dedicated 404 HTML and clears the preceding artifact", () => {
    const root = fixtureRoot();
    for (const path of generateContent(root)) {
      const directory = join(root, "dist/client", path.slice(1));
      mkdirSync(directory, { recursive: true });
      writeFileSync(join(directory, "index.html"), path === "/404" ? "NOT_FOUND" : "HOME");
    }
    mkdirSync(join(root, "dist-pages/removed"), { recursive: true });
    writeFileSync(join(root, "dist-pages/removed/index.html"), "STALE");
    preparePages(root);
    expect(readFileSync(join(root, "dist-pages/404.html"), "utf8")).toBe("NOT_FOUND");
    expect(existsSync(join(root, "dist-pages/removed"))).toBe(false);
    expect(existsSync(join(root, "dist-pages/.nojekyll"))).toBe(true);
    expect(readFileSync(join(root, "public/sitemap.xml"), "utf8")).not.toContain("/404");
  });
});
