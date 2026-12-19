import { EducationSection } from "@/components/education-section";
import { pageContent } from "@/config/page-content";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FocusAreas } from "@/components/focus-areas";
import { Button } from "@/components/ui/button";
import { profile } from "@/config/profile";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      pageContent.about.metadata.title,
      pageContent.about.metadata.description,
      "/about",
    ),
  component: About,
});
function About() {
  return (
    <>
      <section className="site-container page-content about-intro">
        <p className="eyebrow">{pageContent.about.eyebrow}</p>
        <h1 className="page-title">{pageContent.about.title}<span className="text-primary">.</span>
        </h1>
        <div className="about-layout">
          <div className="about-copy">
            <p>{pageContent.about.introduction}</p>
            <p>{pageContent.about.interests}</p>
            <p>{pageContent.about.careerDirection}</p>
            <p>{pageContent.about.learningApproach}</p>
            <Button variant="outline" asChild>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                Find me on GitHub
                <ArrowUpRight />
              </a>
            </Button>
          </div>
          <EducationSection compact />
        </div>
      </section>
      <FocusAreas detailed />
    </>
  );
}
