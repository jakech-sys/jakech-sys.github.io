import { createFileRoute } from "@tanstack/react-router";
import { ContentCollection } from "@/components/content-collection";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/labs/")({
  head: () =>
    pageHead(
      "Engineering Lab | John Akech",
      "Engineering Lab from John Akech's exploration of infrastructure engineering, cloud and distributed systems.",
      "/labs",
    ),
  component: Collection,
});
function Collection() {
  return <ContentCollection kind="labs" />;
}
