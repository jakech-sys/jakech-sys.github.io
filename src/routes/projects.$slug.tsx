import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContentDetail } from "@/components/content-detail";
import { getEntry } from "@/lib/content";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const entry = getEntry("projects", params.slug);
    if (!entry) throw notFound();
    return entry;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(
          `${loaderData.title} | John Akech`,
          loaderData.summary,
          `/projects/${loaderData.slug}`,
          loaderData.cover,
        )
      : pageHead("Entry unavailable | John Akech", "This entry is not available.", "/projects"),
  component: Detail,
});
function Detail() {
  const entry = Route.useLoaderData();
  return <ContentDetail entry={entry} />;
}
