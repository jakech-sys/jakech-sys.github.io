import { Availability, ProfilePortrait } from "@/components/profile-presentation";
import { pageContent } from "@/config/page-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SystemsLandscape } from "@/components/systems-landscape";
import { profile } from "@/config/profile";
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
  return (
    <>
      <section className="hero site-container">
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
                <Link to="/about/">
                  Explore my interests
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact/">Get in touch</Link>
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
      </section>
      <SystemsLandscape />
      <section className="home-bottom">
        <div className="site-container home-bottom-inner">
          <div>
            <p className="eyebrow">{pageContent.index.approachEyebrow}</p>
            <h2>Evidence before claims.</h2>
            <p>{pageContent.index.approachDescription}</p>
            <Link to="/about/" className="text-link">
              Read about my approach
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div>
            <p className="eyebrow">{pageContent.index.opportunitiesEyebrow}</p>
            <h2>Start a conversation.</h2>
            <p>{pageContent.index.opportunitiesDescription}</p>
            <Link to="/contact/" className="text-link">
              Contact me <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
