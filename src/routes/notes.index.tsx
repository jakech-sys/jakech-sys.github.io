import { createFileRoute } from "@tanstack/react-router";
import { ContentCollection } from "@/components/content-collection";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/notes/")({
  head: () =>
    pageHead(
      "Engineering Notes | John Akech",
      "Engineering Notes from John Akech's exploration of infrastructure engineering, cloud and distributed systems.",
      "/notes",
    ),
  component: Collection,
});
function Collection() {
  return <ContentCollection kind="notes" />;
}
