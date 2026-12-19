import { EducationSection } from "@/components/education-section";
import { Availability } from "@/components/profile-presentation";
import { pageContent } from "@/config/page-content";
import { createFileRoute } from "@tanstack/react-router";
import { Download, Printer, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, focusAreas } from "@/config/profile";
import { pageHead } from "@/lib/seo";
import { getCollection } from "@/lib/content";
import { VerifiedCredentials } from "@/components/verified-credentials";
export const Route = createFileRoute("/resume")({
  head: () =>
    pageHead(
      pageContent.resume.metadata.title,
      pageContent.resume.metadata.description,
      "/resume",
    ),
  component: Resume,
});
function Resume() {
  const projects = getCollection("projects");
  return (
    <div className="site-container page-content resume-page">
      <div className="resume-toolbar">
        <p className="eyebrow">{pageContent.resume.eyebrow}</p>
        <div className="flex gap-2">
          {profile.resumePdf && (
            <Button asChild>
              <a href={profile.resumePdf} download>
                <Download />
                Download PDF
              </a>
            </Button>
          )}
          <Button variant="outline" onClick={() => window.print()}>
            <Printer />
            Print profile
          </Button>
        </div>
      </div>
      <h1 className="page-title">
        {profile.name}<span className="text-primary">.</span>
      </h1>
      <p className="resume-headline">{profile.headline}</p>
      <p className="text-muted-foreground">{profile.location}</p>
      <div className="resume-contact">
        <a href={profile.github}>
          <Github size={16} />
          {profile.githubLabel}
        </a>
        <a href={profile.linkedin}>
          <Linkedin size={16} />
          {profile.linkedinLabel}
        </a>
        {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
      </div>
      <Availability />
      <section className="resume-section">
        <h2>Professional summary</h2>
        <p>{pageContent.resume.summary}</p>
      </section>
      <section className="resume-section">
        <h2>Education</h2>
        <EducationSection />
      </section>
      <section className="resume-section">
        <h2>Technical interests & learning areas</h2>
        <div className="resume-focus">
          {focusAreas.map((area) => (
            <div key={area.id}>
              <h3>{area.title}</h3>
              <p>{area.topics.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
      {projects.length > 0 && (
        <section className="resume-section">
          <h2>Engineering projects</h2>
          {projects.map((project) => (
            <div key={project.slug}>
              <h3>
                {project.title} · {project.status}
              </h3>
              <p>{project.summary}</p>
            </div>
          ))}
        </section>
      )}
      <VerifiedCredentials />
    </div>
  );
}
