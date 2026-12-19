import { Availability, ProfilePortrait, BrandMark } from "@/components/profile-presentation";
import { pageContent } from "@/config/page-content";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, MapPin, Mail } from "lucide-react";
import { profile } from "@/config/profile";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      pageContent.contact.metadata.title,
      pageContent.contact.metadata.description,
      "/contact",
      profile.photo,
    ),
  component: Contact,
});
function Contact() {
  return (
    <section className="site-container page-content contact-page">
      <p className="eyebrow">{pageContent.contact.eyebrow}</p>
      <h1 className="page-title">
        {pageContent.contact.title}
        <span className="text-primary">.</span>
      </h1>
      <p className="page-lead">{pageContent.contact.introduction}</p>
      <Availability />
      <div className="contact-layout">
        <div className="contact-identity">
          {profile.photo ? (
            <ProfilePortrait />
          ) : (
            <div className="contact-monogram">
              <BrandMark />
            </div>
          )}
          <h2>{profile.name}</h2>
          <p>{profile.headline}</p>
          <span className="location">
            <MapPin size={16} />
            {profile.location}
          </span>
        </div>
        <div className="contact-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <Github size={24} />
            <div>
              <h3>GitHub</h3>
              <span>{profile.githubLabel}</span>
            </div>
            <ArrowUpRight size={20} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin size={24} />
            <div>
              <h3>LinkedIn</h3>
              <span>{profile.linkedinLabel}</span>
            </div>
            <ArrowUpRight size={20} />
          </a>
          {profile.email && (
            <a href={`mailto:${profile.email}`}>
              <Mail size={24} />
              <div>
                <h3>Email</h3>
                <span>{profile.email}</span>
              </div>
              <ArrowUpRight size={20} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
