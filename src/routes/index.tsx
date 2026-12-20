import { Availability, ProfilePortrait } from "@/components/profile-presentation";
import { pageContent } from "@/config/page-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/config/profile";
import { pageHead } from "@/lib/seo";
import { getCollection } from "@/lib/content";
import { EducationSection } from "@/components/education-section";
import { FocusAreas } from "@/components/focus-areas";

const projectRoles: Record<string, string> = {
  "enterprise-cloud-migration": "Team project",
  "openstack-networking-application": "Individual project",
  "docker-swarm-kubernetes-azure": "Team project",
  "azure-vmss-autoscaling": "Individual project",
};
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      pageContent.index.metadata.title,
      pageContent.index.metadata.description,
      "/",
      profile.photo,
    ),
  component: Index,
});
function Index() {
  const projects = getCollection("projects");

  return (
    <>
      <section className="hero" id="home" tabIndex={-1} aria-label="Introduction">
        <div className="site-container hero-inner">
          <div className="hero-layout">
            <div className="hero-copy">
              <h1 className="hero-title">
                <span className="hero-name">{profile.name}</span>
                <span className="hero-headline">{profile.headline}</span>
              </h1>
              <p className="hero-description">{pageContent.index.introduction}</p>
              <p className="hero-description">{pageContent.index.focus}</p>
              <Availability />
              <div className="hero-actions">
                <Button asChild>
                  <a href="#projects">
                    Explore selected work
                    <ArrowRight />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/resume/">View résumé</Link>
                </Button>
                <a
                  className="hero-github"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} />
                  GitHub
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            {profile.photo && <ProfilePortrait framed />}
          </div>
          <dl className="hero-facts">
            <div>
              <dt>University</dt>
              <dd>{profile.university}</dd>
            </div>
            <div>
              <dt>Program</dt>
              <dd>
                {profile.degreeAbbreviation} · {profile.track}
              </dd>
            </div>
            <div>
              <dt>Expected graduation</dt>
              <dd>{profile.graduation}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="home-editorial-section home-about-section" id="about" tabIndex={-1}>
        <div className="site-container">
          <div className="home-section-heading">
            <h2>About</h2>
            <Link to="/about/" className="text-link">
              Full profile <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="home-section-copy">
            <p>{pageContent.about.interests}</p>
            <p>{pageContent.about.learningApproach}</p>
          </div>
        </div>
      </section>
      <section
        className="home-editorial-section home-education-section"
        id="education"
        tabIndex={-1}
      >
        <div className="site-container">
          <div className="home-section-heading">
            <h2>Education</h2>
          </div>
          <EducationSection />
        </div>
      </section>
      {projects.length > 0 && (
        <section
          className="home-projects"
          id="projects"
          tabIndex={-1}
          aria-labelledby="home-projects-heading"
        >
          <div className="site-container">
            <div className="home-section-heading">
              <h2 id="home-projects-heading">Selected Projects</h2>
              <p>
                Infrastructure and cloud engineering projects with implementation details and
                submitted reports.
              </p>
            </div>
            <div className="home-project-grid">
              {projects.map((project) => {
                return (
                  <article className="home-project-card" key={project.slug}>
                    <div className="home-project-copy">
                      <div className="project-card-meta">
                        <span>{projectRoles[project.slug] ?? "Engineering project"}</span>
                      </div>
                      <h3>
                        <Link to="/projects/$slug/" params={{ slug: project.slug }}>
                          {project.title}
                        </Link>
                      </h3>
                      <p>{project.summary}</p>
                      <Link
                        className="project-card-link"
                        to="/projects/$slug/"
                        params={{ slug: project.slug }}
                      >
                        View project <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
            <Link to="/projects/" className="text-link home-projects-more">
              Browse all projects <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      )}
      <FocusAreas />
      <section className="home-editorial-section home-resume-section" id="resume" tabIndex={-1}>
        <div className="site-container">
          <div className="home-section-heading">
            <h2>Résumé</h2>
            <Link to="/resume/" className="text-link">
              View full résumé <ArrowRight size={16} />
            </Link>
          </div>
          <p className="home-section-copy">{pageContent.resume.summary}</p>
        </div>
      </section>
      <section className="home-editorial-section home-contact-section" id="contact" tabIndex={-1}>
        <div className="site-container home-contact-inner">
          <div>
            <div className="home-section-heading">
              <h2>Contact</h2>
              <Link to="/contact/" className="text-link">
                Contact page <ArrowUpRight size={16} />
              </Link>
            </div>
            <p className="home-section-copy">{pageContent.contact.introduction}</p>
          </div>
          <div className="home-contact-links">
            {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
