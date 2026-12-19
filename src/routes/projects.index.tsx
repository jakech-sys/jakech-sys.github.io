import { createFileRoute } from "@tanstack/react-router";
import { ContentCollection } from "@/components/content-collection";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/projects/")({
  head: () =>
    pageHead(
      "Projects | John Akech",
      "Projects from John Akech's exploration of infrastructure engineering, cloud and distributed systems.",
      "/projects",
    ),
  component: Collection,
});
function Collection() {
  return <ContentCollection kind="projects" />;
}
