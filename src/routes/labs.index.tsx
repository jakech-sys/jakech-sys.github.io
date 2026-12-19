import { createFileRoute } from "@tanstack/react-router";
import { ContentCollection } from "@/components/content-collection";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/labs/")({
  head: () =>
    pageHead(
      "Labs | John AKECH",
      "Practical technical laboratories from John AKECH's infrastructure and cloud studies.",
      "/labs",
    ),
  component: Collection,
});
function Collection() {
  return <ContentCollection kind="labs" />;
}
