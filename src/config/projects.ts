import published from "@/content/published.json";
import type { ContentEntry } from "@/lib/content-schema";

// Projects are authored in src/content/projects/*.md, not duplicated here.
// The generated manifest is the central browser-safe data source.
export const portfolioEntries: ContentEntry[] = published as ContentEntry[];
export const projects = portfolioEntries.filter((entry) => entry.kind === "projects");
