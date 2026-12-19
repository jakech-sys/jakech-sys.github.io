import { createFileRoute } from "@tanstack/react-router";
import { ContentCollection } from "@/components/content-collection";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/projects/")({
  head: () =>
    pageHead(
      "Projects | John AKECH",
      "Engineering projects from John AKECH's infrastructure and cloud studies.",
      "/projects",
    ),
  component: Collection,
});
function Collection() {
  return <ContentCollection kind="projects" />;
}
