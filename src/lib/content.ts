import { portfolioEntries } from "@/config/projects";
import type { ContentEntry, ContentKind } from "./content-schema";
export const entries: ContentEntry[] = portfolioEntries;
export const getCollection = (kind: ContentKind) =>
  entries
    .filter((entry) => entry.kind === kind)
    .sort((a, b) => {
      if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
      if (a.order !== undefined) return -1;
      if (b.order !== undefined) return 1;
      if (a.date && b.date) return b.date.localeCompare(a.date);
      if (a.date) return -1;
      if (b.date) return 1;
      return a.title.localeCompare(b.title);
    });
export const getEntry = (kind: ContentKind, slug: string) =>
  entries.find((entry) => entry.kind === kind && entry.slug === slug);
export const collectionNames = {
  projects: "Projects",
  labs: "Labs",
  notes: "Engineering Notes",
};
export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}
