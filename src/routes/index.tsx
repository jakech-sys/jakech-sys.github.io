import { Availability, ProfilePortrait } from "@/components/profile-presentation";
import { pageContent } from "@/config/page-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  GraduationCap,
  MapPin,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FocusAreas } from "@/components/focus-areas";
import { DirectionMap } from "@/components/direction-map";
import { profile } from "@/config/profile";
import { getCollection } from "@/lib/content";
import { pageHead } from "@/lib/seo";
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
  const hasProjects = getCollection("projects").length > 0;
  return (
    <>
      <section className="hero site-container">
        <p className="eyebrow hero-eyebrow">
          <span className="eyebrow-line" />
          INFRASTRUCTURE. CLOUD. DISTRIBUTED SYSTEMS.
        </p>
        <div className="hero-layout">
          <div>
            <h1>
              <span className="hero-greeting">Hello, I’m</span>
              <span className="name">
                {profile.name}<span className="text-foreground">.</span>
              </span>
            </h1>
            <p className="hero-headline">{profile.headline}</p>
            <p className="hero-description">{pageContent.index.introduction}</p>
            <p className="hero-description">{pageContent.index.focus}</p>
            <Availability />
            <div className="hero-actions">
              {hasProjects ? (
                <Button asChild>
                  <Link to="/projects">
                    Explore My Work
                    <ArrowRight />
                  </Link>
                </Button>
              ) : (
                <Button asChild>
                  <Link to="/resume">
                    View My Résumé
                    <ArrowRight />
                  </Link>
                </Button>
              )}
              <Button asChild variant="outline">
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Github />
                  View GitHub
                  <ArrowUpRight />
                </a>
              </Button>
              {profile.resumePdf && (
                <Button asChild variant="outline">
                  <a href={profile.resumePdf} download>
                    <Download />
                    Download Résumé
                  </a>
                </Button>
              )}
            </div>
            <Link to="/contact" className="text-link hero-contact">
              Let’s talk about internship opportunities <ArrowUpRight size={15} />
            </Link>
          </div>
          {profile.photo ? (
            <ProfilePortrait framed />
          ) : (
            <DirectionMap />
          )}
        </div>
        <div className="hero-facts">
          <span>
            <GraduationCap />
            {profile.university}
          </span>
          <span>
            <BookOpen />
            {profile.degreeAbbreviation} · {profile.track} · Class of {profile.graduation}
          </span>
          <span>
            <MapPin />
            {profile.location}
          </span>
        </div>
      </section>
      <section className="site-container portfolio-guide" aria-labelledby="guide-heading">
        <div className="guide-intro">
          <p className="eyebrow">{pageContent.index.guideEyebrow}</p>
          <h2 id="guide-heading">{pageContent.index.sectionTitle}<span className="text-primary">.</span>
          </h2>
          <p>{pageContent.index.guideIntroduction}</p>
        </div>
        <div className="guide-links">
          <Link to="/about" className="guide-link">
            <span className="guide-number">01</span>
            <div>
              <h3>Background & approach</h3>
              <p>{pageContent.index.backgroundDescription}</p>
            </div>
            <ArrowUpRight size={20} />
          </Link>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="guide-link">
            <span className="guide-number">02</span>
            <div>
              <h3>Explore my GitHub</h3>
              <p>{pageContent.index.githubDescription}</p>
            </div>
            <ArrowUpRight size={20} />
          </a>
          <Link to="/resume" className="guide-link">
            <span className="guide-number">03</span>
            <div>
              <h3>Professional profile</h3>
              <p>{pageContent.index.resumeDescription}</p>
            </div>
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>
      <FocusAreas />
      <section className="home-bottom">
        <div className="site-container home-bottom-inner">
          <div>
            <p className="eyebrow">{pageContent.index.approachEyebrow}</p>
            <h2>Understanding what’s underneath.</h2>
            <p>{pageContent.index.approachDescription}</p>
            <Link to="/about" className="text-link">
              My approach to engineering
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div>
            <p className="eyebrow">{pageContent.index.opportunitiesEyebrow}</p>
            <h2>Have an opportunity in mind?</h2>
            <p>{pageContent.index.opportunitiesDescription}</p>
            <Link to="/contact" className="text-link">
              Let’s connect <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
