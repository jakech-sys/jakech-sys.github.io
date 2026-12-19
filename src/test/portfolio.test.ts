import { describe, expect, it } from "vitest";
import { profile } from "@/config/profile";
import { validateEntry, readingTime } from "@/lib/content-schema";
import { entries } from "@/lib/content";
const metadata = {
  title: "Validation fixture",
  slug: "validation-fixture",
  summary: "Content validation fixture, not a public portfolio entry.",
  published: true,
  date: "2026-12-12",
  categories: ["Linux"],
};
describe("Professional integrity", () => {
  it("preserves the required professional headline", () => {
    expect(profile.headline).toBe("Infrastructure Engineering | Cloud & Distributed Systems");
  });
  it("uses the supplied graduation year", () => {
    expect(profile.graduation).toBe(2028);
  });
  it("preserves the supplied internship availability", () => {
    expect(profile.availability).toBe("Open to Summer 2027 Internship Opportunities");
  });
  it("does not expose an unavailable résumé download", () => {
    expect(profile.resumePdf).toBe("");
  });
  it("contains no fabricated projects, labs or notes", () => {
    expect(entries).toEqual([]);
  });
  it("uses the owner-supplied portfolio domain", () => {
    expect(profile.siteUrl).toBe("https://jakech.me");
  });
});
describe("Publishing validation", () => {
  it("requires real content for a published article", () => {
    expect(() => validateEntry(metadata, "", "notes")).toThrow("nonempty Markdown");
  });
  it("requires an explicit project status", () => {
    expect(() => validateEntry(metadata, "Actual test content", "projects")).toThrow(
      "require a status",
    );
  });
  it.each(["Planned", "In Progress", "Completed"])("accepts the requested status %s", (status) => {
    expect(validateEntry({ ...metadata, status }, "Test content", "labs").status).toBe(status);
  });
  it("rejects fabricated status categories", () => {
    expect(() =>
      validateEntry({ ...metadata, status: "Expert" }, "Test content", "projects"),
    ).toThrow();
  });
  it("rejects impossible dates", () => {
    expect(() =>
      validateEntry({ ...metadata, date: "2026-02-30" }, "Test content", "notes"),
    ).toThrow();
  });
  it("rejects incomplete required metadata", () => {
    expect(() => validateEntry({ ...metadata, title: "" }, "Test content", "notes")).toThrow();
  });
  it.each(["repository", "demo"])("rejects a non-HTTPS %s link", (field) => {
    expect(() =>
      validateEntry({ ...metadata, [field]: "javascript:alert(1)" }, "Test content", "notes"),
    ).toThrow();
  });
  it.each(["repository", "demo"])("accepts a valid HTTPS %s link", (field) => {
    const entry = validateEntry(
      { ...metadata, [field]: "https://github.com/jakech-sys" },
      "Test content",
      "notes",
    );
    expect(field === "repository" ? entry.repository : entry.demo).toBe(
      "https://github.com/jakech-sys",
    );
  });
  it("calculates reading time from the actual article", () => {
    expect(readingTime(Array.from({ length: 401 }, () => "word").join(" "))).toBe(3);
  });
});
