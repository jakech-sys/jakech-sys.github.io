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
    pageHead(pageContent.about.metadata.title, pageContent.about.metadata.description, "/about"),
  component: About,
});
function About() {
  return (
    <>
      <section className="site-container page-content about-intro">
        <h1 className="page-title">{pageContent.about.title}</h1>
        <p className="page-lead about-lead">{pageContent.about.introduction}</p>
        <div className="about-layout">
          <div className="about-copy">
            <section>
              <h2>Technical Interests</h2>
              <p>{pageContent.about.interests}</p>
            </section>
            <section>
              <h2>Learning Approach</h2>
              <p>{pageContent.about.learningApproach}</p>
            </section>
            <section>
              <h2>Career Aspirations</h2>
              <p>{pageContent.about.careerDirection}</p>
              <p>
                My longer-term goal is to develop the knowledge and engineering judgment required to
                build and operate reliable, secure, and scalable computing systems.
              </p>
            </section>
            <Button variant="outline" asChild>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                Find me on GitHub
                <ArrowUpRight />
              </a>
            </Button>
          </div>
          <aside className="about-sidebar">
            <EducationSection compact />
          </aside>
        </div>
      </section>
      <FocusAreas detailed />
    </>
  );
}
