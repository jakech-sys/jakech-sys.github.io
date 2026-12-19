import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { preparePages } from "../../scripts/prepare-pages";

describe("Pages artifact preparation", () => {
  it("preserves report PDF bytes when creating the Pages artifact", () => {
    const projectRoot = mkdtempSync(join(tmpdir(), "portfolio-pages-"));
    const pdfBytes = Buffer.from([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0xff, 0x00]);

    try {
      for (const path of [
        "src/content/projects",
        "src/content/labs",
        "src/content/notes",
        "public/documents",
        "dist/client/404",
        "dist/client/about",
        "dist/client/contact",
        "dist/client/projects",
        "dist/client/projects/test-project",
        "dist/client/resume",
      ]) {
        mkdirSync(resolve(projectRoot, path), { recursive: true });
      }

      writeFileSync(
        resolve(projectRoot, "src/content/projects/test-project.md"),
        [
          "---",
          "title: Test project",
          "slug: test-project",
          'summary: "A test project."',
          "published: true",
          "categories: [Testing]",
          "status: Completed",
          "report: /documents/test-report.pdf",
          "---",
          "",
          "Test content.",
          "",
        ].join("\n"),
      );
      writeFileSync(resolve(projectRoot, "public/documents/test-report.pdf"), pdfBytes);
      for (const path of [
        "index.html",
        "404/index.html",
        "about/index.html",
        "contact/index.html",
        "projects/index.html",
        "projects/test-project/index.html",
        "resume/index.html",
      ]) {
        writeFileSync(resolve(projectRoot, "dist/client", path), "<!doctype html>");
      }

      preparePages(projectRoot);

      expect(readFileSync(resolve(projectRoot, "dist-pages/documents/test-report.pdf"))).toEqual(
        pdfBytes,
      );
    } finally {
      rmSync(projectRoot, { recursive: true, force: true });
    }
  });
});
