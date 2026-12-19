// @vitest-environment node
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { verifyLocalPortrait } from "../../scripts/verify-assets";
import { generateContent } from "../../scripts/content";

const roots: string[] = [];
function root() {
  const directory = mkdtempSync(join(tmpdir(), "portfolio-independent-"));
  roots.push(directory);
  return directory;
}
afterEach(() =>
  roots.splice(0).forEach((directory) => rmSync(directory, { recursive: true, force: true })),
);

describe("Independent maintenance", () => {
  it("keeps jakech.me consistent across sitemap, robots and GitHub Pages domain", () => {
    const directory = root();
    mkdirSync(join(directory, "public"));
    generateContent(directory);
    expect(readFileSync(join(directory, "public/CNAME"), "utf8")).toBe("jakech.me\n");
    expect(readFileSync(join(directory, "public/robots.txt"), "utf8")).toContain(
      "https://jakech.me/sitemap.xml",
    );
    expect(readFileSync(join(directory, "public/sitemap.xml"), "utf8")).toContain(
      "https://jakech.me/about",
    );
  });
  it("preserves an owner-provided local portrait", () => {
    const destination = join(root(), "portrait.jpg");
    writeFileSync(destination, "OWNER_PHOTO");
    verifyLocalPortrait(destination);
    expect(readFileSync(destination, "utf8")).toBe("OWNER_PHOTO");
  });
  it("fails clearly when the authorized local portrait is missing", () => {
    expect(() => verifyLocalPortrait(join(root(), "missing-portrait.jpg"))).toThrow(
      "builds do not fetch external assets",
    );
  });
});
