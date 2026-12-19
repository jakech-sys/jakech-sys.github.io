import { portfolioEntries } from "@/config/projects";
import type { ContentEntry, ContentKind } from "./content-schema";
export const entries: ContentEntry[] = portfolioEntries;
export const getCollection = (kind: ContentKind) => entries.filter((entry) => entry.kind === kind);
export const getEntry = (kind: ContentKind, slug: string) =>
  entries.find((entry) => entry.kind === kind && entry.slug === slug);
export const collectionNames = {
  projects: "Projects",
  labs: "Engineering Lab",
  notes: "Engineering Notes",
};
export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}
