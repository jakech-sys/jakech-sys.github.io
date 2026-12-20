import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { profile } from "@/config/profile";
import { education } from "@/config/education";
import { focusAreas, technicalSkills } from "@/config/skills";
import { portfolioAssets } from "@/config/assets";
import { pageHead } from "@/lib/seo";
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
  it("uses the established personal name and headline", () => {
    expect(profile.name).toBe("John AKECH");
    expect(profile.headline).toBe(
      "Infrastructure Engineering | Cloud & Distributed Systems | Intelligent Systems",
    );
  });
  it("uses the supplied graduation year", () => {
    expect(profile.graduation).toBe(2028);
  });
  it("includes the supplied African Leadership University degree and dates", () => {
    expect(education[1]).toMatchObject({
      university: "African Leadership University",
      degree: "Bachelor of Science in Software Engineering",
      startDate: "January 2023",
      endDate: "July 2026",
      specialization: "Machine Learning",
    });
  });
  it("preserves the supplied internship availability", () => {
    expect(profile.availability).toBe(
      "Open to Summer 2027 internship opportunities in infrastructure, cloud, and DevOps engineering",
    );
  });
  it("does not expose an unavailable résumé download", () => {
    expect(profile.resumePdf).toBe("");
  });
  it("contains only the verified submitted course projects", () => {
    expect(entries.map((entry) => entry.slug).sort()).toEqual([
      "azure-vmss-autoscaling",
      "docker-swarm-kubernetes-azure",
      "enterprise-cloud-migration",
      "openstack-networking-application",
    ]);
    expect(entries.every((entry) => entry.status === "Completed")).toBe(true);
    expect(entries.map((entry) => entry.order)).toEqual([1, 2, 3, 4]);
    expect(entries.map((entry) => entry.slug)).toEqual([
      "enterprise-cloud-migration",
      "openstack-networking-application",
      "docker-swarm-kubernetes-azure",
      "azure-vmss-autoscaling",
    ]);
    expect(
      entries.map(
        (entry) => `Project ${String(entries.length - (entry.order ?? 0) + 1).padStart(2, "0")}`,
      ),
    ).toEqual(["Project 04", "Project 03", "Project 02", "Project 01"]);
    const teamProject = entries.find((entry) => entry.slug === "enterprise-cloud-migration");
    expect(teamProject?.repository).toBe("https://github.com/saul888/Group3-Cloud-Migration-2026");
    expect(entries.every((entry) => Boolean(entry.report))).toBe(true);
  });
  it("uses the owner-supplied portfolio domain", () => {
    expect(profile.siteUrl).toBe("https://jakech.me");
  });
  it("uses the self-hosted authorized portrait", () => {
    expect(profile.photo).toBe("/images/profile/john-akech-portrait.jpg");
    expect(
      existsSync(resolve(process.cwd(), "public/images/profile/john-akech-portrait.jpg")),
    ).toBe(true);
  });
  it("uses the local portrait in absolute social metadata URLs", () => {
    const metadata = pageHead("Home", "Portfolio introduction", "/", profile.photo).meta;
    expect(metadata).toContainEqual({
      property: "og:image",
      content: "https://jakech.me/images/profile/john-akech-portrait.jpg",
    });
    expect(metadata).toContainEqual({
      property: "og:image:alt",
      content: "Portrait of John AKECH",
    });
    expect(metadata).toContainEqual({
      name: "twitter:image",
      content: "https://jakech.me/images/profile/john-akech-portrait.jpg",
    });
  });
  it("preserves all seven focus areas and classifies them as technical interests", () => {
    expect(focusAreas.map((area) => area.id)).toEqual(["01", "02", "03", "04", "05", "06", "07"]);
    expect(technicalSkills).toEqual([]);
    expect(focusAreas[6].title).toBe("AI Agents & Agentic Systems Engineering");
  });
  it("describes the requested agent engineering lifecycle", () => {
    const lifecycle = focusAreas[6];
    const stages = "stages" in lifecycle ? lifecycle.stages : [];
    expect(stages.map((stage) => stage.action)).toEqual([
      "Build",
      "Deploy & Scale",
      "Govern",
      "Optimize",
    ]);
    expect(stages[0].description).toContain("agent CLI");
    expect(stages[0].description).toContain("ADK");
    expect(stages[0].description).toContain("Kubernetes investigation tools");
    expect(stages[0].description).toContain("LLM-as-a-judge");
    expect(stages[1].description).toContain("Agent Runtime");
    expect(stages[1].description).toContain("GKE");
    expect(stages[1].description).toContain("MCP");
    expect(stages[1].description).toContain("Memory Bank");
    expect(stages[2].description).toContain("SPIFFE");
    expect(stages[2].description).toContain("without static keys");
    expect(stages[2].description).toContain("Agent Gateway");
    expect(stages[3].description).toContain("Cloud Trace");
    expect(stages[3].description).toContain("Cloud Logging");
    expect(stages[3].description).toContain("Cloud Monitoring");
    expect(stages[3].description).toContain("token and duration budgets");
  });
  it("uses the authoritative capitalization and descriptions for the seven domains", () => {
    expect(focusAreas.map((area) => area.title)).toEqual([
      "Computing Systems & Infrastructure",
      "Cloud & Distributed Systems",
      "Networking & Cybersecurity",
      "Software Engineering & Automation",
      "Containers & Orchestration",
      "Reliability & Observability",
      "AI Agents & Agentic Systems Engineering",
    ]);
    expect(focusAreas[1].topics).toContain("Amazon Web Services (AWS)");
    expect(focusAreas[2].topics).toContain("Zero Trust Architecture");
    expect(focusAreas[3].topics).toContain("Infrastructure Automation");
    expect(focusAreas[4].topics).toContain("Resource Management");
    expect(focusAreas[5].topics).toContain("Performance Engineering");
  });
  it("groups agent engineering topics across the four requested lifecycle stages", () => {
    const agentFocus = focusAreas[6];
    if (!("stages" in agentFocus))
      throw new Error("Agent focus area must define lifecycle stages.");
    expect(agentFocus.stages.map((stage) => stage.action)).toEqual([
      "Build",
      "Deploy & Scale",
      "Govern",
      "Optimize",
    ]);
    expect(agentFocus.stages[0].topics).toContain("LLM-as-a-Judge Evaluation");
    expect(agentFocus.stages[1].topics).toContain("Model Context Protocol (MCP)");
    expect(agentFocus.stages[1].description).toContain("authentication, authorization");
    expect(agentFocus.stages[2].topics).toContain(
      "Secure Production Identity Framework for Everyone (SPIFFE)",
    );
    expect(agentFocus.stages[3].topics).toContain("OpenTelemetry");
  });
  it("serves the named portfolio logo from the local brand-assets directory", () => {
    expect(portfolioAssets.logo).toBe("/images/brand/john-akech-logo.svg");
    expect(existsSync(resolve(process.cwd(), "public", portfolioAssets.logo.slice(1)))).toBe(true);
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
