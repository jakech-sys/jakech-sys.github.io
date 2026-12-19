import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/404")({
  head: () => {
    const head = pageHead(
      "Page not found | John Akech",
      "The requested page is not available on John Akech's engineering portfolio.",
      "/404",
    );
    return { ...head, meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  component: NotFoundPage,
});

function NotFoundPage() {
  return (
    <section className="site-container page-content">
      <p className="eyebrow">404</p>
      <h1 className="page-title">
        Page not found<span className="text-primary">.</span>
      </h1>
      <p className="page-lead">This page may have moved or is no longer available.</p>
      <Button asChild className="mt-8">
        <Link to="/">
          <ArrowLeft />
          Back to home
        </Link>
      </Button>
    </section>
  );
}
