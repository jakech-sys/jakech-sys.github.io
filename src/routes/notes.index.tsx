import { createFileRoute } from "@tanstack/react-router";
import { ContentCollection } from "@/components/content-collection";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/notes/")({
  head: () =>
    pageHead(
      "Engineering Notes | John AKECH",
      "Engineering notes from John AKECH's infrastructure and cloud studies.",
      "/notes",
    ),
  component: Collection,
});
function Collection() {
  return <ContentCollection kind="notes" />;
}
