// @vitest-environment node
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { downloadPortrait } from "../../scripts/local-assets";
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
  it("preserves an owner-provided local portrait without downloading or overwriting it", async () => {
    const destination = join(root(), "portrait.jpg");
    writeFileSync(destination, "OWNER_PHOTO");
    const fetcher = vi.fn<typeof fetch>();
    await downloadPortrait(destination, fetcher);
    expect(fetcher).not.toHaveBeenCalled();
    expect(readFileSync(destination, "utf8")).toBe("OWNER_PHOTO");
  });
  it("stores a successful image download in the independent artifact", async () => {
    const destination = join(root(), "images/profile/portrait.jpg");
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValue(
        new Response("IMAGE_BYTES", { headers: { "content-type": "image/jpeg" } }),
      );
    await downloadPortrait(destination, fetcher);
    expect(readFileSync(destination, "utf8")).toBe("IMAGE_BYTES");
  });
  it("refuses a failed download rather than shipping a login page as the portrait", async () => {
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("LOGIN", { headers: { "content-type": "text/html" } }));
    await expect(downloadPortrait(join(root(), "portrait.jpg"), fetcher)).rejects.toThrow(
      "Portrait download failed",
    );
  });
});
