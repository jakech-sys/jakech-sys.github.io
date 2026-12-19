import { z } from "zod";

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const date = new Date(value);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "Use a valid YYYY-MM-DD date");
export const contentSchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  summary: z.string().min(1),
  published: z.boolean(),
  date: isoDate.optional(),
  order: z.number().int().positive().optional(),
  updated: isoDate.optional(),
  categories: z.array(z.string().min(1)).min(1),
  status: z.enum(["Planned", "In Progress", "Completed"]).optional(),
  repository: z
    .string()
    .url()
    .refine((value) => value.startsWith("https://"), "Use an HTTPS URL")
    .optional(),
  demo: z
    .string()
    .url()
    .refine((value) => value.startsWith("https://"), "Use an HTTPS URL")
    .optional(),
  report: z
    .string()
    .refine(
      (value) => value.startsWith("/documents/") || value.startsWith("https://"),
      "Use a public /documents/ path or HTTPS URL",
    )
    .optional(),
  cover: z
    .string()
    .refine(
      (v) => v.startsWith("/images/") || v.startsWith("https://"),
      "Use a public /images/ path or HTTPS URL",
    )
    .optional(),
});
export type ContentMetadata = z.infer<typeof contentSchema>;
export type ContentKind = "projects" | "labs" | "notes";
export type ContentEntry = ContentMetadata & {
  kind: ContentKind;
  body: string;
  readingTime: number;
};
export const contentKinds: ContentKind[] = ["projects", "labs", "notes"];
export function readingTime(body: string) {
  return Math.max(1, Math.ceil(body.trim().split(/\s+/).filter(Boolean).length / 200));
}
export function validateEntry(metadata: unknown, body: string, kind: ContentKind): ContentEntry {
  const data = contentSchema.parse(metadata);
  if (kind !== "notes" && !data.status) throw new Error("Projects and labs require a status");
  if (data.published && !body.trim())
    throw new Error("Published entries require nonempty Markdown content");
  if (data.updated && data.date && data.updated < data.date)
    throw new Error("Updated date cannot precede publication date");
  return { ...data, kind, body, readingTime: readingTime(body) };
}
